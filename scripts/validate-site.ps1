param(
    [string]$Root = (Get-Location).Path
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

Push-Location $Root
try {
    if (-not (Test-Path 'pages')) {
        Write-Error "Could not find 'pages' directory in $Root"
        exit 1
    }

    $issues = New-Object System.Collections.Generic.List[string]

    function Add-Issue {
        param([string]$Message)
        $issues.Add($Message)
    }

    function Resolve-ReferencePath {
        param(
            [string]$BaseDir,
            [string]$Reference
        )

        $clean = ($Reference.Split('?')[0]).Split('#')[0]
        if ([string]::IsNullOrWhiteSpace($clean)) {
            return $null
        }

        if ($clean -match '^(https?:|mailto:|tel:|#|data:|javascript:)') {
            return $null
        }

        $normalized = $clean.TrimStart('/')
        return [System.IO.Path]::GetFullPath((Join-Path $BaseDir $normalized))
    }

    function Test-LocalReference {
        param(
            [string]$SourceName,
            [string]$BaseDir,
            [string]$Reference
        )

        $resolved = Resolve-ReferencePath -BaseDir $BaseDir -Reference $Reference
        if ($null -eq $resolved) {
            return
        }

        if (-not (Test-Path $resolved)) {
            Add-Issue "${SourceName}: missing local reference '$Reference'"
        }
    }

    Get-ChildItem -Path pages -Filter *.html | ForEach-Object {
        $file = $_.FullName
        $name = $_.Name
        $dir = Split-Path $file -Parent
        $content = Get-Content -Raw -Path $file

        # Check local href/src references
        [regex]::Matches($content, '(?:href|src)="([^"]+)"') | ForEach-Object {
            $ref = $_.Groups[1].Value
            if ($ref -match '^(https?:|mailto:|tel:|#|data:|javascript:)') { return }

            $clean = ($ref.Split('?')[0]).Split('#')[0]
            if ([string]::IsNullOrWhiteSpace($clean)) { return }

            $resolved = [System.IO.Path]::GetFullPath((Join-Path $dir $clean))
            if (-not (Test-Path $resolved)) {
                Add-Issue "${name}: missing local reference '$ref'"
            }
        }

        # Check image alt attributes
        [regex]::Matches($content, '<img\b[^>]*>', 'IgnoreCase') | ForEach-Object {
            $tag = $_.Value
            if ($tag -notmatch '\balt\s*=') {
                Add-Issue "${name}: image missing alt -> $tag"
            }
        }

        # Check duplicate ids
        $ids = [regex]::Matches($content, '\bid\s*=\s*"([^"]+)"', 'IgnoreCase') | ForEach-Object { $_.Groups[1].Value }
        $duplicates = $ids | Group-Object | Where-Object { $_.Count -gt 1 }
        foreach ($dup in $duplicates) {
            Add-Issue "${name}: duplicate id '$($dup.Name)' count=$($dup.Count)"
        }
    }

    if (Test-Path 'manifest.json') {
        try {
            $manifest = Get-Content -Raw -Path 'manifest.json' | ConvertFrom-Json
        } catch {
            Add-Issue "manifest.json: invalid JSON -> $($_.Exception.Message)"
            $manifest = $null
        }

        if ($manifest) {
            $manifestRefs = New-Object System.Collections.Generic.List[string]

            if ($manifest.start_url) {
                $manifestRefs.Add([string]$manifest.start_url)
            }

            foreach ($icon in @($manifest.icons)) {
                if ($icon -and $icon.src) {
                    $manifestRefs.Add([string]$icon.src)
                }
            }

            foreach ($shot in @($manifest.screenshots)) {
                if ($shot -and $shot.src) {
                    $manifestRefs.Add([string]$shot.src)
                }
            }

            foreach ($shortcut in @($manifest.shortcuts)) {
                if ($shortcut -and $shortcut.url) {
                    $manifestRefs.Add([string]$shortcut.url)
                }

                foreach ($shortcutIcon in @($shortcut.icons)) {
                    if ($shortcutIcon -and $shortcutIcon.src) {
                        $manifestRefs.Add([string]$shortcutIcon.src)
                    }
                }
            }

            foreach ($ref in $manifestRefs) {
                Test-LocalReference -SourceName 'manifest.json' -BaseDir $Root -Reference $ref
            }
        }
    }

    foreach ($runtimeFile in @('script.js', 'service-worker.js')) {
        if (-not (Test-Path $runtimeFile)) {
            continue
        }

        $runtimeBaseDir = if ($runtimeFile -eq 'script.js') { Join-Path $Root 'pages' } else { $Root }
        $runtimeContent = Get-Content -Raw -Path $runtimeFile
        $runtimeRefs = [regex]::Matches(
            $runtimeContent,
            '(?:\.{1,2}/)?(?:images|pages)/[^"''`<>\s)]+|(?:styles\.css|script\.js|manifest\.json)'
        ) | ForEach-Object { $_.Value } | Select-Object -Unique

        foreach ($ref in $runtimeRefs) {
            Test-LocalReference -SourceName $runtimeFile -BaseDir $runtimeBaseDir -Reference $ref
        }
    }

    if ($issues.Count -eq 0) {
        Write-Host 'VALIDATION_OK: no local reference, alt, or duplicate id issues found.'
        exit 0
    }

    Write-Host 'VALIDATION_FAILED:'
    $issues | ForEach-Object { Write-Host " - $_" }
    exit 1
}
finally {
    Pop-Location
}

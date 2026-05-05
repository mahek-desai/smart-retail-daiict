$file = "src\i18n\content.js"
$lines = Get-Content $file -Encoding UTF8
$startLine = -1
$endLine = -1
for ($i = 0; $i -lt $lines.Count; $i++) {
    if ($lines[$i] -match "Gujarati Analysis" -and $startLine -lt 0) { $startLine = $i }
    if ($lines[$i] -match "export function getContentForLanguage" -and $startLine -ge 0 -and $endLine -lt 0) { $endLine = $i }
}
Write-Host "Start: $startLine, End: $endLine, Total: $($lines.Count)"

$cleanGujaratiAnalysis = @'
// --- Gujarati Analysis ---
CONTENT.gu.analysis.stores = [
  { value: 'Store123', label: 'સ્ટોર 123 - અમદાવાદ (ડેમો)', enabled: true },
  { value: 'Store456', label: 'સ્ટોર 456 - સુરત (ટૂંક સ.)', enabled: false },
  { value: 'Store789', label: 'સ્ટોર 789 - વડોદરા (ટૂ. સ.)', enabled: false },
];
CONTENT.gu.analysis.aisles = [
  { value: 'A1', label: 'ગ. A1 - ‌ ‌' },
  { value: 'A2', label: 'ગ. A2 - ‌' },
  { value: 'B1', label: 'ગ. B1 - ‌ ‌' },
  { value: 'B2', label: 'ગ. B2 - ‌' },
  { value: 'C1', label: 'ગ. C1 - ‌' },
];
CONTENT.gu.analysis.controls.analyzeImage = 'છ. ‌';
CONTENT.gu.analysis.controls.analyzeVideo = 'વ. ‌';
CONTENT.gu.analysis.dropzone.previewAlt = 'અ. ‌';
CONTENT.gu.analysis.shelfPrefix = 'શ.';
CONTENT.gu.analysis.extra = {
  analyzingYolo: 'YOLO11 + ResNet50 ‌...',
  uploadHint: '‌ ‌ Analyze ‌ ‌',
  annotatedResult: '‌ ‌',
  productsDetected: '‌ ‌',
  shelfStatus: '‌ ‌',
  stockLevel: '‌ ‌',
  coverage: '‌',
  products: '‌',
  uniqueClasses: '‌ ‌',
  detectedProducts: '‌ ‌',
  framesAnalyzed: '‌ ‌',
  totalFrames: '‌ ‌',
  fps: 'FPS',
  avgProductsPerFrame: '‌ / ‌',
  aggregateShelfStatus: '‌ ‌ (‌)',
  detectedAllFrames: '‌ ‌ (‌ 10)',
  detectedInFrame: '‌ ‌',
  frameAnalysisTitle: '‌ ‌',
  frameTimeline: '‌ ‌ ‌',
  items: '‌',
  checkPlanogram: '‌ ‌',
  checking: '‌...',
  all: '‌',
  misplaced: '‌',
  missing: '‌',
  unauthorized: '‌',
  hideDetails: '‌ ‌',
  viewDetails: '‌ ‌',
  showLess: '‌ ‌',
  showMore: '‌ ‌',
  noViolations: '‌ ‌ ‌.',
  showingAll: '‌ ‌ ‌.',
  expected: '‌',
  found: '‌',
  atRisk: '‌',
  row: '‌',
  pos: '‌',
  videoSummary: '‌ ‌ ‌',
  generatedAlerts: '‌ ‌',
};
'@

$before = $lines[0..($startLine - 1)]
$after = $lines[$endLine..($lines.Count - 1)]
$newContent = ($before -join "`r`n") + "`r`n" + $cleanGujaratiAnalysis + "`r`n" + ($after -join "`r`n")
[System.IO.File]::WriteAllText((Join-Path (Get-Location) $file), $newContent, [System.Text.Encoding]::UTF8)
Write-Host "Done! New line count: $((Get-Content $file).Count)"

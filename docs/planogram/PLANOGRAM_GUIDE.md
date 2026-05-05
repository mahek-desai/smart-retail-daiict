# Planogram: What to Use for This Problem Statement

## Short answer
You need both:
- an image dataset for detection/classification model training
- a JSON planogram file as ground truth for comparison

A shelf image dataset alone is not enough for strict planogram compliance checks unless it also provides expected slot-level shelf layout labels per store/aisle/shelf.

## What the problem statement suggests
The statement suggests:
- Grocery Store dataset, SKU-110K for shelf vision tasks
- sample planogram layouts in JSON format for intended layout

So the expected pattern is:
1) detect products from camera/image
2) compare with JSON planogram layout

## Can we directly use dataset for planogram comparison?
Usually no, not directly.
Most public retail datasets are good for detection and SKU recognition, but they usually do not contain your real store's expected merchandising layout by slot and facings.

## What to do in your project
1) Use public datasets to train/improve detection and SKU recognition.
2) Create store-specific planogram JSON files (like the sample in this folder).
3) In runtime, compare detections with JSON and return:
- compliance score
- missing facings
- unauthorized products
- priority/revenue impact

## Scoring rubric for demo (recommended)
Use weighted penalties and convert to 0-100 score:

compliance_score = max(0, 100 - total_penalty)

Suggested penalties:
- missing expected SKU: 8 x priority_weight
- wrong SKU in slot: 10 x priority_weight
- fewer facings than expected: 4 x missing_facings x priority_weight
- unauthorized SKU: 5
- price mismatch: 6 x priority_weight

Shelf health bands:
- healthy: >= 85
- warning: 60 to 84.99
- critical: < 60

## API payload you can post now
Use POST /api/v1/planogram with this shape:
- store_id
- aisle
- shelf_id (or shelfId)
- layout[] with: position, productId, facing

Extra metadata fields are allowed for future scoring logic.

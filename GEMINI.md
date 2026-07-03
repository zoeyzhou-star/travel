# AI Studio Agent Guidelines

## Kansai Travel POI JSON Output Constraints

When outputting Kansai travel POI (景点/店铺) data in JSON format, you must strictly follow these constraints:

1. **Strictly Forbidden URL Generation**: Do **NOT** invent, synthesize, or output any placeholder or dummy HTTP/HTTPS image URLs.
2. **Field Naming**: Unify the image field name exactly as `"image_key"` for each travel POI object.
3. **Identifier Format**: The value of `"image_key"` must be the lowercase, English Romanization (romaji) of the attraction/shop name, with all spaces and dashes replaced by underscores (`_`). Do not include any other special characters.
   - *Example*: 清水寺 outputs `"kiyomizu_dera"`
   - *Example*: 金阁寺 outputs `"kinkaku_ji"`
4. **No File Extensions**: The `"image_key"` value must **NOT** contain any file extensions (such as `.jpg`, `.png`, `.webp`, etc.).

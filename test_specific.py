import urllib.request
import urllib.error

# Test specific candidate IDs for products that need unique images
candidates = {
    "latte_unique": [
        "photo-1517705998095-d89a8f4c47e9",  # latte specific
        "photo-1541167760496-1628856ab772",  # shared
        "photo-1511920170033-f8396924c348",
    ],
    "flat_white_unique": [
        "photo-1541167760496-1628856ab772",  # macchiato/cappuccino style
        "photo-1511920170033-f8396924c348",
        "photo-1497935586351-b67a41e05f6b",
    ],
    "mocha_unique": [
        "photo-1559056399-334d5e4a5b8f",  # chocolate coffee
        "photo-1510591509098-4f154d0e1818",  # was broken
        "photo-1541167760496-1628856ab772",
    ],
    "pain_au_chocolat_unique": [
        "photo-1484723091739-30a097e8f929",  # pain au chocolat specific
        "photo-1549902883-5b9d0b1b8c1e",  # chocolate croissant
        "photo-1555507036-ab1f4038808a",  # croissant
    ],
    "contact_interior": [
        "photo-1495474472287-4d71bcdd2085",  # coffee shop
        "photo-1447933601403-0c6688de566e",  # roaster
        "photo-1517701550927-30cf4ba1dba5",  # coffee
    ],
}

def test_url(photo_id):
    url = f"https://images.unsplash.com/{photo_id}?w=400&q=80"
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        response = urllib.request.urlopen(req, timeout=10)
        return response.getcode() == 200
    except Exception as e:
        return False

for category, ids in candidates.items():
    working = []
    for pid in ids:
        if test_url(pid):
            working.append(pid)
    print(f"{category}: {working}")

import urllib.request
import urllib.error

# Map of product -> list of candidate Unsplash photo IDs to test
# We'll test these and pick the ones that work and match
candidates = {
    "espresso_simple": [
        "photo-1510707577719-ae7c14805e3a",  # current - espresso in white cup
        "photo-1511920170033-f8396924c348",  # espresso closeup
        "photo-1497515114629-f71d768fd07c",  # espresso shot
        "photo-1514432324607-a09d9b4aefdd",  # doppio
    ],
    "doppio": [
        "photo-1514432324607-a09d9b4aefdd",  # current - doppio
        "photo-1497935586351-b67a41e05f6b",  # double shot
        "photo-1511920170033-f8396924c348",
    ],
    "americano": [
        "photo-1517701550927-30cf4ba1dba5",  # current - americano
        "photo-1454980352643-b07bf4f0b4e6",  # black coffee
        "photo-1461023058943-07fcbe16d735",  # cold brew (not americano)
    ],
    "macchiato": [
        "photo-1541167760496-1628856ab772",  # current - macchiato/cappuccino
        "photo-1517705998095-d89a8f4c47e9",  # macchiato
        "photo-1510591509098-4f154d0e1818",  # was broken before
    ],
    "cappuccino": [
        "photo-1541167760496-1628856ab772",  # current - shared with macchiato
        "photo-1572442388796-11668a67e53d",  # latte art
        "photo-1495474472287-4d71bcdd2085",  # coffee with foam
        "photo-1517705998095-d89a8f4c47e9",
    ],
    "latte": [
        "photo-1572442388796-11668a67e53d",  # current - latte art
        "photo-1541167760496-1628856ab772",
        "photo-1517705998095-d89a8f4c47e9",
    ],
    "flat_white": [
        "photo-1517701550927-30cf4ba1dba5",  # current - shared with americano
        "photo-1572442388796-11668a67e53d",  # latte art
        "photo-1541167760496-1628856ab772",
    ],
    "mocha": [
        "photo-1572442388796-11668a67e53d",  # current - shared with latte
        "photo-1510591509098-4f154d0e1818",  # was broken
        "photo-1541167760496-1628856ab772",
        "photo-1559056399-334d5e4a5b8f",  # chocolate coffee
    ],
    "cold_brew": [
        "photo-1461023058943-07fcbe16d735",  # current - cold brew in glass
        "photo-1517487881594-2787fef5ebf7",  # iced coffee
    ],
    "iced_latte": [
        "photo-1517487881594-2787fef5ebf7",  # current - iced latte
        "photo-1461023058943-07fcbe16d735",
    ],
    "frappe": [
        "photo-1553530666-ba11a7da3888",  # current - frappe
        "photo-1572490331390-f3205b4d29e7",  # iced coffee with cream
    ],
    "affogato": [
        "photo-1571877227200-a0d98ea607e9",  # current - affogato
        "photo-1563805042-7684c019e1cb",  # ice cream coffee
    ],
    "croissant": [
        "photo-1555507036-ab1f4038808a",  # current - croissant
        "photo-1555507036-ab1f4038808a",
    ],
    "pain_au_chocolat": [
        "photo-1554118811-1e0d58224f24",  # current - generic interior (wrong!)
        "photo-1555507036-ab1f4038808a",  # croissant (similar)
        "photo-1484723091739-30a097e8f929",  # pain au chocolat
        "photo-1549902883-5b9d0b1b8c1e",  # chocolate croissant
    ],
    "cinnamon_roll": [
        "photo-1509365465985-25d11c17e812",  # current - cinnamon roll
        "photo-1606313564200-e75d5e30476c",
    ],
    "scones": [
        "photo-1567306226416-28f0efdc88ce",  # current - scones
        "photo-1509365465985-25d11c17e812",
    ],
    "brownie": [
        "photo-1606313564200-e75d5e30476c",  # current - brownie
        "photo-1607958996333-41aef7caefaa",
    ],
    "muffin_vegano": [
        "photo-1607958996333-41aef7caefaa",  # current - muffin
        "photo-1606313564200-e75d5e30476c",
    ],
    "hero": [
        "photo-1495474472287-4d71bcdd2085",  # current - coffee shop
        "photo-1554118811-1e0d58224f24",  # interior
        "photo-1447933601403-0c6688de566e",  # roaster
    ],
    "about": [
        "photo-1447933601403-0c6688de566e",  # current - roaster/beans
        "photo-1495474472287-4d71bcdd2085",
    ],
    "contact": [
        "photo-1554118811-1e0d58224f24",  # current - interior (same as pain au chocolat)
        "photo-1495474472287-4d71bcdd2085",
        "photo-1447933601403-0c6688de566e",
    ],
}

def test_url(photo_id):
    url = f"https://images.unsplash.com/{photo_id}?w=400&q=80"
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        response = urllib.request.urlopen(req, timeout=10)
        return response.getcode() == 200
    except:
        return False

results = {}
for product, ids in candidates.items():
    working = []
    for pid in ids:
        if test_url(pid):
            working.append(pid)
    results[product] = working
    status = "✓" if working else "✗"
    print(f"{status} {product}: {working}")

print("\n" + "="*60)
print("RECOMMENDED UNIQUE IMAGES PER PRODUCT:")
print("="*60)
used = set()
for product, ids in results.items():
    # Pick first unused, or first available
    chosen = None
    for pid in ids:
        if pid not in used:
            chosen = pid
            used.add(pid)
            break
    if not chosen and ids:
        chosen = ids[0]
    print(f"{product}: {chosen}")

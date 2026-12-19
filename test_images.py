import urllib.request
import urllib.error
import re

# Extract all image URLs from the HTML
with open('cafeteria/index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Find all unsplash URLs
urls = re.findall(r'https://images\.unsplash\.com/[^"\s>]+', content)

print(f"Found {len(urls)} image URLs to test\n")

results = []
for i, url in enumerate(urls, 1):
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        response = urllib.request.urlopen(req, timeout=10)
        status = response.getcode()
        results.append((url, status, "OK"))
        print(f"✓ [{i}/{len(urls)}] {status} - {url[:80]}...")
    except urllib.error.HTTPError as e:
        results.append((url, e.code, f"HTTP {e.code}"))
        print(f"✗ [{i}/{len(urls)}] HTTP {e.code} - {url[:80]}...")
    except Exception as e:
        results.append((url, 0, f"Error: {e}"))
        print(f"✗ [{i}/{len(urls)}] Error: {e} - {url[:80]}...")

print("\n" + "="*60)
print("SUMMARY")
print("="*60)
broken = [r for r in results if r[1] != 200]
print(f"Total: {len(results)} | Working: {len(results) - len(broken)} | Broken: {len(broken)}")

if broken:
    print("\nBROKEN IMAGES:")
    for url, code, msg in broken:
        print(f"  {code} - {url}")

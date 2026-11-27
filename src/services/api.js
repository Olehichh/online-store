const BASE_URL = "https://dummyjson.com";

export async function getProducts({
  limit = 12,
  skip = 0,
  search = "",
  category = "",
}) {
  let url = `${BASE_URL}/products?limit=${limit}&skip=${skip}`;

  if (search.trim()) {
    url = `${BASE_URL}/products/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`;
  } else if (category) {
    url = `${BASE_URL}/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`;
  }

  const res = await fetch(url);
  if (!res.ok) throw new Error("Не вдалося завантажити товари");
  return res.json();
}

export async function getCategories() {
  const res = await fetch(`${BASE_URL}/products/category-list`);
  if (!res.ok) throw new Error("Не вдалося завантажити категорії");
  return res.json();
}

export async function getProductById(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  if (!res.ok) throw new Error("Товар не знайдено");
  return res.json();
}

export async function loginUser(username, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!res.ok) {
    throw new Error("Невірний логін або пароль");
  }
  return res.json();
}

import axios from "axios";

// 1. Створюємо інтерфейс для поста відповідно до умов
interface Post {
  id: number;
  title: string;
  body: string;
}

// 2. Типізуємо повернення асинхронної функції як Promise, що містить масив постів
async function fetchPosts(): Promise<Post[]> {
  // 3. Передаємо інтерфейс <Post[]> як дженерик у метод axios.get
  const response = await axios.get<Post[]>(
    'https://jsonplaceholder.typicode.com/posts'
  );
  return response.data; // тепер response.data автоматично має тип Post[]
}

fetchPosts().then((posts) => {
  console.log(posts[0].title); // TypeScript знає, що у posts[0] є властивість title
});
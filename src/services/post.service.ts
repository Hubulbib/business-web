import type { Post } from "../entities/types";
import $api from "../http/http";

/**
 * Сервис работы с API публикаций бизнес-кабинета.
 * Поддерживает CRUD-операции и multipart-загрузку медиа.
 */
export class PostService {
  static async getPostList(cafeId: number) {
    return await $api.get(`/cafe/${cafeId}/posts`);
  }

  static async createPost(
    cafeId: number,
    body: Omit<Post, "id" | "createdAt" | "updatedAt" | "cafeId" | "media">,
    files: File[]
  ) {
    // multipart/form-data используется для отправки текста и файлов одним запросом.
    const formData = new FormData();
    for (const key of Object.keys(body) as Array<keyof typeof body>) {
      const value = body[key];
      if (value !== undefined && value !== null) {
        formData.append(key, value as any);
      }
    }
    for (const file of files) {
      formData.append("files", file);
    }
    return await $api.post(`/cafe/${cafeId}/posts`, formData);
  }

  static async getPost(cafeId: number, postId: number) {
    return $api.get(`/cafe/${cafeId}/posts/${postId}`);
  }

  static async editPost(
    cafeId: number,
    postId: number,
    body: Omit<Post, "id" | "createdAt" | "updatedAt" | "cafeId" | "media">,
    files: File[]
  ) {
    // Для редактирования применяется та же схема формирования FormData.
    const formData = new FormData();
    for (const key of Object.keys(body) as Array<keyof typeof body>) {
      const value = body[key];
      if (value !== undefined && value !== null) {
        formData.append(key, value as any);
      }
    }
    for (const file of files) {
      formData.append("files", file);
    }
    return await $api.put(`/cafe/${cafeId}/posts/${postId}`, formData);
  }

  static async deletePost(cafeId: number, postId: number) {
    return $api.delete(`/cafe/${cafeId}/posts/${postId}`);
  }
}

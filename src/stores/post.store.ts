import { makeAutoObservable } from "mobx";
import type { Post } from "../entities/types";
import { PostService } from "../services/post.service";

/**
 * MobX-хранилище публикаций бизнес-кабинета.
 * Управляет списком постов, выбранным постом и состоянием загрузки.
 */
export class PostStore {
  constructor() {
    makeAutoObservable(this, {}, { deep: true });
  }

  postList: Post[] = [];
  post: Post | null = null;
  isPostLoading: boolean = false;

  setPostList = (postList: Post[]) => {
    this.postList = postList;
  };

  setPost = (post: Post) => {
    this.post = post;
  };

  setIsPostLoading = (loading: boolean) => {
    this.isPostLoading = loading;
  };

  /** Загружает список постов выбранного заведения. */
  getPostList = async (cafeId: number) => {
    this.setIsPostLoading(true);
    try {
      const { data } = await PostService.getPostList(cafeId);
      this.setPostList(data.data);
    } catch (err) {
      throw err;
    } finally {
      this.setIsPostLoading(false);
    }
  };

  /** Загружает один пост для экрана просмотра/редактирования. */
  getPost = async (cafeId: number, postId: number) => {
    this.setIsPostLoading(true);
    try {
      const post = (await PostService.getPost(cafeId, postId)).data.data;
      this.setPost(post);
    } catch (err) {
      throw err;
    } finally {
      this.setIsPostLoading(false);
    }
  };

  /** Создает пост и добавляет его в начало локального списка. */
  createPost = async (
    cafeId: number,
    body: Omit<Post, "id" | "createdAt" | "updatedAt" | "cafeId" | "media">,
    files: File[]
  ) => {
    this.setIsPostLoading(true);
    try {
      const post = (await PostService.createPost(cafeId, body, files)).data
        .data;
      this.setPostList([post, ...this.postList]);
    } catch (err) {
      throw err;
    } finally {
      this.setIsPostLoading(false);
    }
  };

  /** Обновляет существующий пост и синхронизирует его со store. */
  editPost = async (
    cafeId: number,
    postId: number,
    body: Omit<Post, "id" | "createdAt" | "updatedAt" | "cafeId" | "media">,
    files: File[]
  ) => {
    this.setIsPostLoading(true);
    try {
      const post = (await PostService.editPost(cafeId, postId, body, files))
        .data.data;
      this.setPost(post);
    } catch (err) {
      throw err;
    } finally {
      this.setIsPostLoading(false);
    }
  };

  /** Удаляет пост и очищает его из текущего списка postList. */
  deletePost = async (cafeId: number, postId: number) => {
    this.setIsPostLoading(true);
    try {
      await PostService.deletePost(cafeId, postId);
      this.setPostList(this.postList.filter((el) => el.id !== postId));
    } catch (err) {
      throw err;
    } finally {
      this.setIsPostLoading(false);
    }
  };
}

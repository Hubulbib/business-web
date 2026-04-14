import type { Promotion } from "../entities/types";
import $api from "../http/http";

/**
 * Сервис API для управления акциями в бизнес-кабинете.
 */
export class PromotionService {
  static async getPromotionList(cafeId: number) {
    return await $api.get(`/cafe/${cafeId}/promotions`);
  }

  static async createPromotion(
    cafeId: number,
    body: Omit<
      Promotion,
      "id" | "createdAt" | "updatedAt" | "cafeId" | "media" | "dateStart"
    > & { dateStart?: Date },
    files: File[]
  ) {
    // Подготовка multipart/form-data для совместной передачи полей и файлов.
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
    return await $api.post(`/cafe/${cafeId}/promotions`, formData);
  }

  static async getPromotion(cafeId: number, promotionId: number) {
    return $api.get(`/cafe/${cafeId}/promotions/${promotionId}`);
  }

  static async editPromotion(
    cafeId: number,
    promotionId: number,
    body: Omit<
      Promotion,
      "id" | "createdAt" | "updatedAt" | "cafeId" | "media" | "dateStart"
    > & { dateStart?: Date },
    files: File[]
  ) {
    // Повторно используем схему упаковки данных в FormData.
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
    return await $api.put(
      `/cafe/${cafeId}/promotions/${promotionId}`,
      formData
    );
  }

  static async deletePromotion(cafeId: number, promotionId: number) {
    return $api.delete(`/cafe/${cafeId}/promotions/${promotionId}`);
  }
}

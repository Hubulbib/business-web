import type {
  Cafe,
  CafeInfo,
  CafeSchedule,
  Editor,
  SocialNetwork,
} from "../entities/types";
import $api from "../http/http";

export class CafeService {
  static async getCafe(cafeId: number) {
    return await $api.get(`/cafe/${cafeId}`);
  }

  static async getCafeStats(cafeId: number) {
    return await $api.get(`/cafe/${cafeId}/stats`);
  }

  static async getCafeReviewList(cafeId: number) {
    return await $api.get(`/cafe/${cafeId}/review`);
  }

  static async getCafeList() {
    return await $api.get(`/cafe/by-owner`);
  }

  static async getCafeEditorList(cafeId: number) {
    return await $api.get(`/cafe/${cafeId}/editors`);
  }

  static async getCafeSchedule(cafeId: number) {
    return await $api.get(`/cafe/${cafeId}/schedules`);
  }

  static async getCafeSocialNetworks(cafeId: number) {
    return await $api.get(`/cafe/${cafeId}/social-networks`);
  }

  static async editCafe(
    cafeId: number,
    editBody: Partial<
      Omit<
        Cafe,
        "id" | "cityId" | "ownerId" | "createdAt" | "updatedAt" | "info"
      > & {
        info: Omit<CafeInfo, "id" | "cafeId" | "cafe" | "socialNetworks">;
      }
    >
  ) {
    return $api.patch(`/cafe/${cafeId}`, editBody);
  }

  static async editSchedule(
    cafeId: number,
    editBody: Omit<CafeSchedule, "id" | "cafeId" | "cafe">
  ) {
    return await $api.patch(`/cafe/${cafeId}/schedules`, editBody);
  }

  static async editSocialNetworks(
    cafeId: number,
    editBody: Omit<SocialNetwork, "id" | "cafeInfoId" | "cafeInfo">[]
  ) {
    return await $api.patch(`/cafe/${cafeId}/social-networks/`, editBody);
  }

  static async editEditors(
    cafeId: number,
    body: Pick<Editor, "userId"> & { userId: string }[]
  ) {
    return await $api.put(`cafe/${cafeId}/editors`, body);
  }

  static async createEditor(cafeId: number, body: Pick<Editor, "userId">) {
    return await $api.post(`cafe/${cafeId}/editors`, body);
  }

  static async deleteEditor(cafeId: number, editorId: number) {
    return await $api.delete(`/cafe/${cafeId}/editors/${editorId}`);
  }

  static async editAvatar(cafeId: number, file: File) {
    const formData = new FormData();
    formData.append("avatar", file);
    return await $api.patch(`/cafe/${cafeId}/avatar`, formData);
  }
}

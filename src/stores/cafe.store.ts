import { makeAutoObservable } from "mobx";
import type {
  Cafe,
  CafeInfo,
  CafeSchedule,
  Editor,
  Review,
  SocialNetwork,
} from "../entities/types";
import { CafeService } from "../services/cafe.service";
import { cloudStorage, retrieveLaunchParams } from "@tma.js/sdk-react";

interface ICafeStats {
  posts: number;
  reviews: number;
  editors: number;
  promotions: number;
}

interface ISetActiveCafe {
  setActiveCafe(): Promise<void>;
  setActiveCafe(cafeId: number): Promise<void>;
}

/**
 * Централизованное хранилище бизнес-данных по заведению:
 * карточка кафе, статистика, расписание, соцсети и редакторы.
 */
export class CafeStore implements ISetActiveCafe {
  cafe: Cafe | null = null;
  cafeSchedule: CafeSchedule | null = null;
  cafeSocialNetworks: SocialNetwork[] = [];
  cafeStats: ICafeStats | null = null;
  cafeReviews: Review[] = [];
  cafeOwnerList: Cafe[] = [];
  cafeEditorList: Editor[] = [];

  activeCafe: Cafe | null = null;
  isCafeLoading: boolean = false;

  constructor() {
    makeAutoObservable(this, {}, { deep: true });
  }

  setCafe(cafe: Cafe) {
    this.cafe = cafe;
  }

  setCafeSchedule(schedule: CafeSchedule) {
    this.cafeSchedule = schedule;
  }

  setCafeSocialNetworks(socialNetworks: SocialNetwork[]) {
    this.cafeSocialNetworks = socialNetworks;
  }

  setCafeStats(cafeStats: ICafeStats) {
    this.cafeStats = cafeStats;
  }

  setCafeReviews(reviews: Review[]) {
    this.cafeReviews = reviews;
  }

  setCafeOwnerList(ownerList: Cafe[]) {
    this.cafeOwnerList = ownerList;
  }

  setCafeEditorList(editorList: Editor[]) {
    this.cafeEditorList = editorList;
  }

  setIsCafeLoading(isLoading: boolean) {
    this.isCafeLoading = isLoading;
  }

  private isOwner = (cafe: Cafe | null) =>
    cafe &&
    cafe?.user?.tgId ===
      retrieveLaunchParams().tgWebAppData?.user?.id.toString();

  /**
   * Определяет активное кафе для текущей сессии.
   * Приоритет выбора: переданный id -> cloudStorage -> первое кафе владельца.
   */
  setActiveCafe = async (cafeId?: number) => {
    let cafe: Cafe | null = null;

    // Если передан cafeId — получаем кафе по id (из сети)
    if (cafeId) {
      cafe = (await CafeService.getCafe(cafeId)).data.data;
      if (this.isOwner(cafe)) {
        this.activeCafe = cafe;
        return;
      }
      this.activeCafe = null;
    }

    // Если не удалось найти или не передан cafeId — пробуем из cloudStorage
    if (!this.activeCafe && cloudStorage.isSupported()) {
      const lastCafe: Cafe | null = JSON.parse(
        (await cloudStorage.getItem("activeCafe")) || "null"
      );
      if (this.isOwner(lastCafe)) {
        this.activeCafe = lastCafe;
        return;
      }
      this.activeCafe = null;
    }

    // Если все еще нет activeCafe — ставим первое из списка владельца
    if (!this.activeCafe && this.cafeOwnerList.length > 0) {
      const fallback = this.cafeOwnerList[0];
      this.activeCafe = fallback;
      if (cloudStorage.isSupported()) {
        await cloudStorage.setItem("activeCafe", JSON.stringify(fallback));
      }
    }
  };

  getCafe = async (cafeId: number) => {
    this.setIsCafeLoading(true);
    try {
      const cafe: Cafe & { info: CafeInfo } = (
        await CafeService.getCafe(cafeId)
      ).data.data;
      this.setCafe(cafe);
    } catch (err) {
      throw err;
    } finally {
      this.setIsCafeLoading(false);
    }
  };

  getCafeSchedule = async (cafeId: number) => {
    this.setIsCafeLoading(true);
    try {
      const schedule: CafeSchedule = (await CafeService.getCafeSchedule(cafeId))
        .data.data;
      this.setCafeSchedule(schedule);
    } catch (err) {
      throw err;
    } finally {
      this.setIsCafeLoading(false);
    }
  };

  getCafeSocialNetworks = async (cafeId: number) => {
    this.setIsCafeLoading(true);
    try {
      const socialNetworks: SocialNetwork[] = (
        await CafeService.getCafeSocialNetworks(cafeId)
      ).data.data;
      this.setCafeSocialNetworks(socialNetworks);
    } catch (err) {
      throw err;
    } finally {
      this.setIsCafeLoading(false);
    }
  };

  /** Получает агрегированную статистику заведения для главного экрана. */
  getCafeStats = async (cafeId: number) => {
    this.setIsCafeLoading(true);
    try {
      const cafeStats: ICafeStats = (await CafeService.getCafeStats(cafeId))
        .data.data;
      this.setCafeStats(cafeStats);
    } catch (err) {
      throw err;
    } finally {
      this.setIsCafeLoading(false);
    }
  };

  getCafeReviews = async (cafeId: number) => {
    this.setIsCafeLoading(true);
    try {
      const cafeReviews: Review[] = (
        await CafeService.getCafeReviewList(cafeId)
      ).data.data;
      this.setCafeReviews(cafeReviews);
    } catch (err) {
      throw err;
    } finally {
      this.setIsCafeLoading(false);
    }
  };

  getCafeOwnerList = async () => {
    this.setIsCafeLoading(true);
    try {
      const cafeList: Cafe[] = (await CafeService.getCafeList()).data.data;
      this.setCafeOwnerList(cafeList);
    } catch (err) {
      throw err;
    } finally {
      this.setIsCafeLoading(false);
    }
  };

  /** Загружает список редакторов, имеющих доступ к заведению. */
  getCafeEditorList = async (cafeId: number) => {
    this.setIsCafeLoading(true);
    try {
      const cafeEditorList: Editor[] = (
        await CafeService.getCafeEditorList(cafeId)
      ).data.data;
      this.setCafeEditorList(cafeEditorList);
    } catch (err) {
      throw err;
    } finally {
      this.setIsCafeLoading(false);
    }
  };

  /** Обновляет карточку кафе и синхронизирует store с сервером. */
  editCafe = async (
    cafeId: number,
    editBody: Partial<
      Omit<
        Cafe,
        "id" | "cityId" | "ownerId" | "createdAt" | "updatedAt" | "info"
      > & {
        info: Omit<CafeInfo, "id" | "cafeId" | "cafe" | "socialNetworks">;
      }
    >
  ) => {
    this.setIsCafeLoading(true);
    try {
      await CafeService.editCafe(cafeId, editBody);
      await this.getCafe(cafeId); // обновляем данные после редактирования
    } catch (err) {
      throw err;
    } finally {
      this.setIsCafeLoading(false);
    }
  };

  editSchedule = async (
    cafeId: number,
    editBody: Omit<CafeSchedule, "id" | "cafeId" | "cafe">
  ) => {
    this.setIsCafeLoading(true);
    try {
      await CafeService.editSchedule(cafeId, editBody);
      await this.getCafe(cafeId);
    } catch (err) {
      throw err;
    } finally {
      this.setIsCafeLoading(false);
    }
  };

  editSocialNetworks = async (
    cafeId: number,
    editBody: Omit<SocialNetwork, "id" | "cafeInfoId" | "cafeInfo">[]
  ) => {
    this.setIsCafeLoading(true);
    try {
      await CafeService.editSocialNetworks(cafeId, editBody);
      await this.getCafe(cafeId);
    } catch (err) {
      throw err;
    } finally {
      this.setIsCafeLoading(false);
    }
  };

  editEditors = async (
    cafeId: number,
    body: Pick<Editor, "userId"> & { userId: string }[]
  ) => {
    this.setIsCafeLoading(true);
    try {
      await CafeService.editEditors(cafeId, body);
    } catch (err) {
      throw err;
    } finally {
      this.setIsCafeLoading(false);
    }
  };

  createEditor = async (cafeId: number, body: Pick<Editor, "userId">) => {
    this.setIsCafeLoading(true);
    try {
      await CafeService.createEditor(cafeId, body);
      await this.getCafeEditorList(cafeId);
    } catch (err) {
      throw err;
    } finally {
      this.setIsCafeLoading(false);
    }
  };

  deleteEditor = async (cafeId: number, editorId: number) => {
    this.setIsCafeLoading(true);
    try {
      await CafeService.deleteEditor(cafeId, editorId);
      await this.getCafeEditorList(cafeId);
    } catch (err) {
      throw err;
    } finally {
      this.setIsCafeLoading(false);
    }
  };

  editAvatar = async (cafeId: number, file: File) => {
    this.setIsCafeLoading(true);
    try {
      await CafeService.editAvatar(cafeId, file);
      await this.getCafe(cafeId);
    } catch (err) {
      throw err;
    } finally {
      this.setIsCafeLoading(false);
    }
  };
}

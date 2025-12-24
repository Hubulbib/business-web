import { createContext } from "react";
import { CafeStore } from "../stores/cafe.store";
import { PostStore } from "../stores/post.store";
import { PromotionStore } from "../stores/promotion.store";
import { ReportStore } from "../stores/report.store";

interface IContext {
  cafeStore: CafeStore;
  postStore: PostStore;
  promotionStore: PromotionStore;
  reportStore: ReportStore;
}

export const Context = createContext<IContext>({
  cafeStore: new CafeStore(),
  postStore: new PostStore(),
  promotionStore: new PromotionStore(),
  reportStore: new ReportStore(),
});

import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";
import { ImageLabelButton } from "../../components/image-label-button/image-label-button.component";
import ShopImage from "../../assets/shop.svg";
import ScheduleImage from "../../assets/schedule.svg";
import PhoneImage from "../../assets/phone.svg";
import GeoImage from "../../assets/geo.svg";
import NewsImage from "../../assets/news.svg";
import PersonImage from "../../assets/people.svg";
import PriceTagImage from "../../assets/price-tag.svg";
import PlusImage from "../../assets/plus.svg";
import styles from "./cafe.module.css";
import { Promotion } from "../../components/promotion/promotion.component";
import { useContext, useEffect, useState } from "react";
import { CafeAddress } from "../../components/cafe-address/cafe-address.component";
import { BottomSheet } from "../../components/bottom-sheet/bottom-sheet.component";
import { CafeSchedule } from "../../components/cafe-schedule/cafe-schedule.component";
import { CafeContact } from "../../components/cafe-contact/cafe-contact.component";
import { Review } from "../../components/review/review.component";
import { CreateEditPost } from "../../components/create-edit-post/create-edit-post.component";
import { CreateEditPromotion } from "../../components/create-edit-promotion/create-edit-promotion.component";
import { Context } from "../../context";
import { Skeleton } from "../../components/skeleton/skeleton.component";

export const CafePage = observer(() => {
  const navigate = useNavigate();
  const {
    cafeStore: {
      activeCafe,
      getCafe,
      getCafeReviews,
      getCafeSchedule,
      getCafeSocialNetworks,
      cafe,
      cafeReviews,
      cafeSchedule,
      cafeSocialNetworks,
      isCafeLoading,
    },
    postStore: { getPostList, postList, isPostLoading },
    promotionStore: { getPromotionList, promotionList, isPromotionLoading },
  } = useContext(Context);

  const [activeTab, setActiveTab] = useState<
    "posts" | "promotions" | "reviews"
  >("promotions");

  const [bottomSheet, setBottomSheet] = useState<any>(null);

  useEffect(() => {
    if (activeCafe) {
      getCafe(activeCafe.id);
      getCafeReviews(activeCafe.id);
      getPostList(activeCafe.id);
      getPromotionList(activeCafe.id);
      getCafeSchedule(activeCafe.id);
      getCafeSocialNetworks(activeCafe.id);
    }
  }, [activeCafe]);

  return (
    <>
      <div className={styles.cafePage}>
        {isCafeLoading ? (
          <Skeleton />
        ) : (
          <section className={styles.header}>
            <div className={styles.avatar}>
              <img src={cafe?.avatar || ShopImage} />
            </div>
            <div className={styles.info}>
              <h1>{cafe?.name}</h1>
              <h5>{cafe?.city?.name}</h5>
              <p>{cafe?.description}</p>
            </div>
          </section>
        )}
        <section className={styles.tools}>
          <ImageLabelButton
            img={GeoImage}
            text="Адрес"
            onClick={() =>
              setBottomSheet(<CafeAddress addresses={cafe?.address || []} />)
            }
          />
          <ImageLabelButton
            img={ScheduleImage}
            text="Расписание"
            onClick={() =>
              setBottomSheet(
                !isCafeLoading ? (
                  <CafeSchedule
                    note={cafeSchedule?.scheduleNotes || ""}
                    schedule={[
                      cafeSchedule?.scheduleMonday || "",
                      cafeSchedule?.scheduleTuesday || "",
                      cafeSchedule?.scheduleWednesday || "",
                      cafeSchedule?.scheduleThursday || "",
                      cafeSchedule?.scheduleFriday || "",
                      cafeSchedule?.scheduleSaturday || "",
                      cafeSchedule?.scheduleSunday || "",
                    ]}
                  />
                ) : (
                  <Skeleton />
                )
              )
            }
          />
          <ImageLabelButton
            img={PhoneImage}
            text="Контакты"
            onClick={() =>
              setBottomSheet(
                !isCafeLoading ? (
                  <CafeContact
                    phones={cafe?.info?.phones || []}
                    socialNetworks={cafeSocialNetworks}
                    email={cafe?.info?.email || ""}
                  />
                ) : (
                  <Skeleton />
                )
              )
            }
          />
        </section>
        <section className={styles.tabs}>
          <div
            className={`${styles.tab} ${
              activeTab === "promotions" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("promotions")}
          >
            <img src={PriceTagImage} />
          </div>
          <div
            className={`${styles.tab} ${
              activeTab === "posts" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("posts")}
          >
            <img src={NewsImage} />
          </div>
          <div
            className={`${styles.tab} ${
              activeTab === "reviews" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("reviews")}
          >
            <img src={PersonImage} />
          </div>
        </section>
        {activeTab === "promotions" ? (
          !isPromotionLoading ? (
            <section className={styles.promotions}>
              <div
                className={styles.createPromotion}
                onClick={() =>
                  setBottomSheet(
                    <CreateEditPromotion
                      type="create"
                      onClose={() => setBottomSheet(null)}
                    />
                  )
                }
              >
                <img src={PlusImage} />
              </div>
              {promotionList.map((el) => (
                <Promotion
                  key={el.id}
                  dateStart={new Date(el.dateStart)}
                  dateEnd={new Date(el.dateEnd)}
                  text={el.title}
                  image={el.media[0]}
                  onClick={() => navigate(`/promotions/${el.id}`)}
                />
              ))}
            </section>
          ) : (
            <Skeleton />
          )
        ) : null}
        {activeTab === "posts" ? (
          !isPostLoading ? (
            <section className={styles.posts}>
              <div
                className={styles.createPost}
                onClick={() =>
                  setBottomSheet(
                    <CreateEditPost
                      type="create"
                      onClose={() => setBottomSheet(null)}
                    />
                  )
                }
              >
                <img src={PlusImage} />
              </div>
              {postList.map((el) => (
                <img
                  key={el.id}
                  src={el.media[0]}
                  onClick={() => navigate(`/posts/${el.id}`)}
                />
              ))}
            </section>
          ) : (
            <Skeleton />
          )
        ) : null}
        {activeTab === "reviews" ? (
          <section className={styles.reviews}>
            <div className={styles.createReview}>
              {/* <button
              onClick={() =>
                activeCafe
                  ? setBottomSheet(
                      <CreateNewReview
                        cafeId={activeCafe?.id}
                        onClose={() => setBottomSheet(null)}
                      />
                    )
                  : null
              }
              >
                + Оставить отзыв
              </button> */}
            </div>
            {!isCafeLoading ? (
              cafeReviews.map((el) => <Review key={el.id} review={el} />)
            ) : (
              <Skeleton />
            )}
          </section>
        ) : null}
      </div>
      <BottomSheet isOpen={!!bottomSheet} onClose={() => setBottomSheet(null)}>
        {bottomSheet}
      </BottomSheet>
    </>
  );
});

/*
<div className={styles.socialNetworks}>
            <img src={TelegramImage} />
            <img src={InstagramImage} />
          </div>
*/

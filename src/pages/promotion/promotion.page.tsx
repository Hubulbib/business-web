import { DropdownMenu } from "../../components/dropdown-menu/dropdown-menu.component";
import styles from "./promotion.module.css";
import { formatDate } from "../../utils/helpers";
import { observer } from "mobx-react-lite";
import { useNavigate, useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { Context } from "../../context";
import { ReportType, type Cafe } from "../../entities/types";
import { BottomSheet } from "../../components/bottom-sheet/bottom-sheet.component";
import { CreateEditPromotion } from "../../components/create-edit-promotion/create-edit-promotion.component";
import { Skeleton } from "../../components/skeleton/skeleton.component";
import { Modal } from "../../components/modal/modal.component";
import { DeleteModal } from "../../components/delete-modal/delete-modal.component";
import { CreateReport } from "../../components/create-report/create-report.component";

/**
 * Страница просмотра акции в бизнес-кабинете.
 *
 * Содержит сценарии редактирования, удаления и отправки жалобы.
 */
export const PromotionPage = observer(() => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    cafeStore: { activeCafe },
    promotionStore: {
      promotion,
      getPromotion,
      deletePromotion,
      isPromotionLoading,
    },
  } = useContext(Context);

  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [media, setMedia] = useState<string>("");
  const [dateEnd, setDateEnd] = useState<Date>();
  const [dateStart, setDateStart] = useState<Date>();
  const [condition, setCondition] = useState<string>("");
  const [createdAt, setCreatedAt] = useState<Date>();
  const [cafe, setCafe] = useState<Cafe>();

  const [bottomSheet, setBottomSheet] = useState<any | null>(null);
  const [modal, setModal] = useState<any | null>(null);

  useEffect(() => {
    // При наличии активного кафе и id акции загружаем актуальные данные.
    if (activeCafe && id) {
      getPromotion(activeCafe.id, +id);
    }
  }, [activeCafe, id]);

  useEffect(() => {
    // После загрузки акции разворачиваем данные в локальные поля формы/экрана.
    if (promotion) {
      setTitle(promotion.title);
      setDescription(promotion.description);
      setMedia(promotion.media[0]);
      setDateEnd(promotion.dateEnd);
      setDateStart(promotion.dateStart);
      setCreatedAt(promotion.createdAt);
      if (promotion.condition) setCondition(promotion.condition);
      if (promotion.cafe) setCafe(promotion.cafe);
    }
  }, [promotion]);

  return (
    <>
      {isPromotionLoading && !promotion ? (
        <Skeleton />
      ) : (
        <div className={styles.promotion}>
          <section className={styles.header}>
            <img src={cafe?.avatar} />
            <h5>{cafe?.name}</h5>
            <DropdownMenu
              elements={[
                {
                  text: "Изменить",
                  onClick: () => {
                    if (id)
                      setBottomSheet(
                        <CreateEditPromotion
                          type="edit"
                          promotionId={+id}
                          onClose={() => {
                            setBottomSheet(null);
                          }}
                        />
                      );
                  },
                },
                {
                  text: "Удалить",
                  onClick: () =>
                    setModal(
                      <DeleteModal
                        deleteText="акцию"
                        onClickCancel={() => setModal(null)}
                        onClickDelete={() => {
                          if (activeCafe && id)
                            deletePromotion(activeCafe.id, +id);
                          navigate("/");
                        }}
                      />
                    ),
                },
                {
                  text: "Пожаловаться",
                  onClick: () =>
                    setBottomSheet(
                      <CreateReport
                        type={ReportType.PROMOTION}
                        onClose={() => setBottomSheet(null)}
                      />
                    ),
                },
              ]}
            />
          </section>
          <section className={styles.media}>
            <img src={media} />
          </section>
          <section className={styles.info}>
            <div>
              {dateStart ? (
                <span>Начало: {formatDate(new Date(dateStart))}</span>
              ) : (
                <></>
              )}
              {dateEnd ? (
                <span>Окончание: {formatDate(new Date(dateEnd))}</span>
              ) : (
                <></>
              )}
            </div>
            <div className={styles.infoContent}>
              <h2>{title}</h2>
              <p>{description}</p>
              {condition ? <p>{condition}</p> : <></>}
            </div>
            <div className={styles.infoDate}>
              <span>{createdAt ? formatDate(new Date(createdAt)) : ""}</span>
            </div>
          </section>
        </div>
      )}
      <BottomSheet isOpen={bottomSheet} onClose={() => setBottomSheet(null)}>
        {bottomSheet}
      </BottomSheet>
      <Modal
        isOpen={modal}
        onClose={() => setModal(null)}
        title="Удаление акции"
      >
        {modal}
      </Modal>
    </>
  );
});

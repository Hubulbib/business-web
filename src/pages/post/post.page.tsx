import styles from "./post.module.css";
import { DropdownMenu } from "../../components/dropdown-menu/dropdown-menu.component";
import { formatDate } from "../../utils/helpers";
import { observer } from "mobx-react-lite";
import { useNavigate, useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { Context } from "../../context";
import { Skeleton } from "../../components/skeleton/skeleton.component";
import { CreateEditPost } from "../../components/create-edit-post/create-edit-post.component";
import { BottomSheet } from "../../components/bottom-sheet/bottom-sheet.component";
import { ReportType, type Cafe } from "../../entities/types";
import { Modal } from "../../components/modal/modal.component";
import { DeleteModal } from "../../components/delete-modal/delete-modal.component";
import { CreateReport } from "../../components/create-report/create-report.component";

/**
 * Страница просмотра публикации в бизнес-кабинете.
 *
 * Поддерживает сценарии редактирования, удаления и отправки жалобы.
 */
export const PostPage = observer(() => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    cafeStore: { activeCafe },
    postStore: { post, getPost, deletePost, isPostLoading },
  } = useContext(Context);

  const [bottomSheet, setBottomSheet] = useState<any | null>(null);
  const [modal, setModal] = useState<any | null>(null);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [media, setMedia] = useState("");
  const [cafe, setCafe] = useState<Cafe | null>();
  const [createdAt, setCreatedAt] = useState<Date>();

  if (!id) {
    navigate("/");
    return;
  }

  useEffect(() => {
    // Загружаем пост при изменении id в URL.
    if (activeCafe && +id) getPost(activeCafe?.id, +id);
  }, [id]);

  useEffect(() => {
    // Синхронизация локального UI-состояния после получения данных поста.
    if (post) {
      setTitle(post.title);
      setText(post.text);
      setMedia(post.media[0]);
      setCafe(post.cafe);
      setCreatedAt(post.createdAt);
    }
  }, [post]);

  return (
    <>
      {isPostLoading && !post ? (
        <Skeleton />
      ) : (
        <div className={styles.postPage}>
          <section className={styles.header}>
            <img src={cafe?.avatar} />
            <h5>{cafe?.name}</h5>
            <DropdownMenu
              elements={[
                {
                  text: "Изменить",
                  onClick: () =>
                    setBottomSheet(
                      <CreateEditPost
                        type="edit"
                        postId={+id}
                        onClose={async () => {
                          setBottomSheet(null);
                        }}
                      />
                    ),
                },
                {
                  text: "Удалить",
                  onClick: () =>
                    setModal(
                      <DeleteModal
                        onClickCancel={() => setModal(null)}
                        onClickDelete={() => {
                          if (activeCafe && id) deletePost(activeCafe.id, +id);
                          navigate("/");
                        }}
                        deleteText="публикацию"
                      />
                    ),
                },
                {
                  text: "Пожаловаться",
                  onClick: () =>
                    setBottomSheet(
                      <CreateReport
                        type={ReportType.POST}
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
            <div className={styles.infoContent}>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
            <div>
              <span>{createdAt ? formatDate(new Date(createdAt)) : <></>}</span>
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

import Block from "components/services/widget/block";
import Container from "components/services/widget/container";
import { useTranslation } from "next-i18next";

import useWidgetAPI from "utils/proxy/use-widget-api";

export default function Component({ service }) {
  const { t } = useTranslation();
  const { widget } = service;
  const { data: shelfData, shelfError } = useWidgetAPI(widget, "shelves", {count: 0});
  const { data: bookData, bookError } = useWidgetAPI(widget, "books", {count: 0});
  const { data: chapterData, chapterError } = useWidgetAPI(widget, "chapters", {count: 0});
  const { data: pageData, pageError } = useWidgetAPI(widget, "pages", {count: 0});

  const error = bookError || chapterError || pageError || shelfError;

  if (error) {
    return <Container service={service} error={error} />;
  }

  return (
    <Container service={service}>
      <Block label="bookstack.shelves" value={shelfData ? t("common.number", { value: shelfData.total }) : null} />
      <Block label="bookstack.books" value={bookData ? t("common.number", { value: bookData.total }) : null} />
      <Block label="bookstack.chapters" value={chapterData ? t("common.number", { value: chapterData.total }) : null} />
      <Block label="bookstack.pages" value={pageData ? t("common.number", { value: pageData.total }) : null} />
    </Container>
  );
}
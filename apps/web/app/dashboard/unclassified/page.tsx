import { useTranslation } from "@/lib/i18n/server";
import Bookmarks from "@/components/dashboard/bookmarks/Bookmarks";

export default async function UnclassifiedBookmarkPage() {
  const { t } = await useTranslation();

  return (
    <Bookmarks
      header={
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <p className="text-2xl">📤 {t("lists.unclassified")}</p>
            <span className="text-sm text-muted-foreground">
              {t("lists.unclassified_description")}
            </span>
          </div>
        </div>
      }
      query={{ unclassified: true }}
      showDivider={true}
      showEditorCard={true}
    />
  );
}
import { useLayoutEffect } from "react";
import { useNavigation } from "expo-router";
import UpdatingBookmarkList from "@/components/bookmarks/UpdatingBookmarkList";
import CustomSafeAreaView from "@/components/ui/CustomSafeAreaView";

export default function Unclassified() {
  const navigator = useNavigation();
  useLayoutEffect(() => {
    navigator.setOptions({
      headerTitle: "📤 Unclassified",
      headerLargeTitle: true,
    });
  }, [navigator]);

  return (
    <CustomSafeAreaView>
      <UpdatingBookmarkList
        query={{
          unclassified: true,
        }}
      />
    </CustomSafeAreaView>
  );
}
"use client";
import TabsProduct from "@/components/modules/Product/TabsProduct";
import MenuItem from "@/components/ui/MenuItem";
import { paddingBot, paddingTop } from "@/utils/props";
import clsx from "clsx";
import React, { useEffect, useState } from "react";
import useMenuTabsStore from "../../../stores/useMenuTabsStore";
import Button from "@/components/ui/Button";
import mississaugaMenu from "./menus/mississaugaMenu";
import pickeringMenu from "./menus/pickeringMenu";
import ridgewayPlazaMenu from "./menus/ridgewayPlazaMenu";
import type { MenuStructure } from "./menus/sharedMenu";

type MenuCategoryKey = keyof MenuStructure;
type MenuItemData = MenuStructure[MenuCategoryKey][number];
type BranchName = "Mississauga" | "Pickering" | "Ridgeway Plaza";

const branchMenus: Record<BranchName, MenuStructure> = {
  Mississauga: mississaugaMenu,
  Pickering: pickeringMenu,
  "Ridgeway Plaza": ridgewayPlazaMenu,
};

const menuSections: { tabIndex: number; key: MenuCategoryKey }[] = [
  { tabIndex: 0, key: "Appetizers" },
  { tabIndex: 1, key: "kidsMenu" },
  { tabIndex: 2, key: "Karahi" },
  { tabIndex: 3, key: "Handi" },
  { tabIndex: 4, key: "BBQ" },
  { tabIndex: 5, key: "RiceCreations" },
  { tabIndex: 6, key: "Vegetarian" },
  { tabIndex: 7, key: "SeaFood" },
  { tabIndex: 8, key: "NaanAndBreads" },
  { tabIndex: 9, key: "Desserts" },
  { tabIndex: 10, key: "ADDONS" },
  { tabIndex: 11, key: "ColdAndHotDrinks" },
];

const branches: BranchName[] = [
  "Mississauga",
  "Pickering",
  "Ridgeway Plaza",
];

const DEFAULT_VISIBLE_ITEMS = 5;

type Props = {
  pb?: "md" | "xl";
  pt?: "md" | "xl";
};

export default function Menu({ pb = "md", pt = "md" }: Props) {
  const { tab, setTab } = useMenuTabsStore();
  const [visibleItems, setVisibleItems] = useState(DEFAULT_VISIBLE_ITEMS);
  const [branch, setBranch] = useState<BranchName>("Mississauga");
  const [isBranchModalOpen, setIsBranchModalOpen] = useState(true);

  const activeMenu = branchMenus[branch];
  const activeSection = menuSections.find((section) => section.tabIndex === tab);
  const activeItems: MenuItemData[] = (activeSection
    ? activeMenu[activeSection.key] ?? []
    : []) as MenuItemData[];
  const hasMoreItems = visibleItems < activeItems.length;

  const handleLoadMore = () => {
    setVisibleItems((prev) => prev + DEFAULT_VISIBLE_ITEMS);
  };

  useEffect(() => {
    setVisibleItems(DEFAULT_VISIBLE_ITEMS);
  }, [tab, branch]);

  useEffect(() => {
    if (isBranchModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isBranchModalOpen]);

  const availableTabs = menuSections
    .filter((section) => (activeMenu[section.key] as MenuItemData[] | undefined)?.length)
    .map((section) => ({
      id: section.tabIndex,
      title:
        section.key === "kidsMenu"
          ? "Kids Menu"
          : section.key === "ColdAndHotDrinks"
          ? "Cold & Hot Drinks"
          : section.key === "NaanAndBreads"
          ? "Naan & Breads"
          : section.key === "RiceCreations"
          ? "Rice Creations"
          : section.key === "ADDONS"
          ? "Add Ons"
          : section.key === "SeaFood"
          ? "Sea Food"
          : section.key === "BBQ"
          ? "Bar B.Q"
          : section.key,
      value: section.tabIndex,
    }));

  useEffect(() => {
    if (!availableTabs.find((item) => item.value === tab) && availableTabs.length) {
      setTab(availableTabs[0].value);
    }
  }, [availableTabs, setTab, tab]);

  const renderMenuItems = (items: MenuItemData[]) => (
    <div className="flex flex-wrap">
      {items.slice(0, visibleItems).map(({ id, ...itemProps }) => (
        <MenuItem key={id} {...itemProps} />
      ))}
    </div>
  );

  const handleBranchSelect = (
    location: BranchName,
    options?: { scrollToMenu?: boolean }
  ) => {
    setBranch(location);
    setIsBranchModalOpen(false);

    if (options?.scrollToMenu) {
      requestAnimationFrame(() => {
        document.getElementById("menu")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    }
  };

  return (
    <section
      id="Menu"
      className={clsx(
        "bg-light-ivory relative",
        paddingTop[pt],
        paddingBot[pb]
      )}
    >
      {isBranchModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60"
          role="dialog"
          aria-modal="true"
          aria-labelledby="branch-modal-title"
        >
          <div className="w-[90%] max-w-sm p-6 mx-4 text-center bg-white rounded-lg shadow-xl sm:max-w-md">
            <h3
              id="branch-modal-title"
              className="text-2xl font-semibold text-neutral-900"
            >
              Choose Your Branch
            </h3>
            <p className="mt-2 text-sm text-neutral-600">
              Select a location to view the menu.
            </p>
            <div className="flex flex-col gap-3 mt-6">
              {branches.map((location) => (
                <button
                  key={location}
                  onClick={() =>
                    handleBranchSelect(location, { scrollToMenu: true })
                  }
                  className={clsx(
                    "rounded-full px-3 py-2 text-sm font-semibold border transition sm:px-4",
                    branch === location
                      ? "bg-primary-500 text-white border-primary-500"
                      : "bg-white text-neutral-800 border-neutral-200 hover:border-primary-500"
                  )}
                >
                  {location}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      <div id="menu" className="absolute -top-20"></div>
      <div className="container container--xs">
        <div className="mx-auto">
          <h2 className="relative mb-4 text-4xl font-bold text-center font-brush text-neutral-900">
            <span className="relative z-10">Our Menu</span>
          </h2>
          <div className="flex flex-col items-center justify-center gap-3 mb-6">
            <p className="text-sm font-semibold text-neutral-900">
              Select a branch to view its menu.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {branches.map((location) => (
                <button
                  key={location}
                  onClick={() => handleBranchSelect(location)}
                  className={clsx(
                    "rounded-full px-3 py-2 text-sm font-semibold border transition sm:px-4",
                    branch === location
                      ? "bg-primary-500 text-white border-primary-500"
                      : "bg-white text-neutral-800 border-neutral-200 hover:border-primary-500"
                  )}
                >
                  {location}
                </button>
              ))}
            </div>
          </div>
          <p className="mb-2 text-lg font-bold text-primary-500">
            Our Signature Dishes
          </p>
          <p className="text-base text-neutral-900">
            At Butt Karahi, every dish is a celebration of authentic Punjabi
            flavors, crafted with fresh ingredients and time-honored recipes.
            Dive into our menu and discover the rich tastes of Pakistan!
          </p>
        </div>

        <TabsProduct tab={tab} setTab={setTab} tabs={availableTabs} />

        {activeItems.length ? (
          <>
            {renderMenuItems(activeItems)}
            {hasMoreItems && (
              <div className="flex justify-end">
                <Button variant="primary" onClick={handleLoadMore}>
                  Load More Menu
                </Button>
              </div>
            )}
          </>
        ) : (
          <p className="mt-6 text-base text-neutral-700">
            Menu not available for this branch yet.
          </p>
        )}
      </div>
    </section>
  );
}

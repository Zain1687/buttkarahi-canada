import { create } from "zustand";

interface State {
  tab: number;
}

interface Actions {
  setTab: (tab: number) => void;
}

const useMenuTabsStore = create<State & Actions>((set) => ({
  tab: 0,
  setTab: (tab) => {
    console.log("Tab set to:", tab);
    set(() => ({ tab }));
  },
}));

export default useMenuTabsStore;

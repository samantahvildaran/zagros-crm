import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Language } from "../../utils/json/sidebarTranslations";
import { getStoredThemeMode, THEME_STORAGE_KEY, type ThemeMode } from "../../utils/theme";

const SIDEBAR_COLLAPSED_KEY = "dreamscore-sidebar-collapsed";
const LANGUAGE_KEY = "dreamscore-lang";

const getStoredLanguage = (): Language => "fa";

type LayoutState = {
  themeMode: ThemeMode;
  language: Language;
  sidebarCollapsed: boolean;
  mobileSidebarOpen: boolean;
};

const initialState: LayoutState = {
  themeMode: getStoredThemeMode(),
  language: getStoredLanguage(),
  sidebarCollapsed: localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === "1",
  mobileSidebarOpen: false,
};

const layoutSlice = createSlice({
  name: "layout",
  initialState,
  reducers: {
    setThemeMode: (state, action: PayloadAction<ThemeMode>) => {
      state.themeMode = action.payload;
      localStorage.setItem(THEME_STORAGE_KEY, action.payload);
    },
    setLanguage: (state, action: PayloadAction<Language>) => {
      state.language = action.payload;
      localStorage.setItem(LANGUAGE_KEY, action.payload);
    },
    setSidebarCollapsed: (state, action: PayloadAction<boolean>) => {
      state.sidebarCollapsed = action.payload;
      localStorage.setItem(SIDEBAR_COLLAPSED_KEY, action.payload ? "1" : "0");
    },
    openMobileSidebar: (state) => {
      state.mobileSidebarOpen = true;
    },
    closeMobileSidebar: (state) => {
      state.mobileSidebarOpen = false;
    },
  },
});

export const { setThemeMode, setLanguage, setSidebarCollapsed, openMobileSidebar, closeMobileSidebar } =
  layoutSlice.actions;

export default layoutSlice.reducer;

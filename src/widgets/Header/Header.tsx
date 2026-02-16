import { type FC, useState, useEffect, useRef, useCallback, useMemo } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { fetchSearchMovies } from "@/api/Movie/Movie";
import type { Movie } from "@/api/Movie/types";
import { useAppSelector } from "@/hooks";
import type { RootState } from "@/stores/store";

import CustomInput from "@/shared/CustomInput";
import CustomIcon from "@/shared/CustomIcon";
import AuthModal from "@/entities/AuthModal";
import SearchDropdown from "@/features/SearchDropdown";

import styles from "./Header.module.scss";

const getNavLinkClassName = (base: string, active: string) =>
  ({ isActive }: { isActive: boolean }) =>
    isActive ? `${base} ${active}` : base;

const Header: FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const navigate = useNavigate();


  const closeSearch = useCallback(() => {
    setSearchQuery("");
    setSearchResults([]);
    setIsDropdownOpen(false);
    setIsSearching(false);
  }, []);

  useEffect(() => {
    return () => {
      if (searchTimerRef.current) {
        clearTimeout(searchTimerRef.current);
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const handleClickOutside = useCallback((e: MouseEvent) => {
    if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
      setIsDropdownOpen(false);
      closeSearch();
    }
  }, [closeSearch]);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [handleClickOutside]);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    if (searchTimerRef.current) {
      clearTimeout(searchTimerRef.current);
    }

    if (!value.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      setIsDropdownOpen(false);
      return;
    }

    searchTimerRef.current = setTimeout(() => {
      setIsSearching(true);
      abortControllerRef.current = new AbortController();

      fetchSearchMovies(value.trim(), abortControllerRef.current.signal)
        .then((movies) => {
          setSearchResults(movies);
          setIsSearching(false);
          setIsDropdownOpen(true);
        })
        .catch(err => {
          if (err.name !== 'AbortError') {
            console.error('Search error:', err);
            setSearchResults([]);
            setIsSearching(false);
          }
        });
    }, 300);
  }, []);

  const handleSelectMovie = useCallback(
    (id: number | null) => {
      if (id !== null) {
        navigate(`/film/${id}`);
        closeSearch();
      }
    },
    [navigate, closeSearch]
  );

  const showDropdown = useMemo(
    () => isDropdownOpen && (isSearching || searchResults.length > 0 || searchQuery.trim().length > 0),
    [isDropdownOpen, isSearching, searchResults.length, searchQuery]
  );


  const navLinkClassMain = useMemo(
    () => getNavLinkClassName(styles.navLink, styles.navLinkActive),
    []
  );

  const { user, status } = useAppSelector((state: RootState) => state.auth);

  const handleOpenAuthModal = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsAuthModalOpen(true);
  }, []);

  const handleCloseAuthModal = useCallback(() => {
    setIsAuthModalOpen(false);
  }, []);

  return (
    <>
      <header>
        <div className="container">
          <div className={styles.wrapper}>
            <NavLink to={"/"} className={styles.headerLogo}><CustomIcon iconId="header-logo" width="144" height="32" /></NavLink>
            <NavLink to={"/"} className={styles.headerLogoMobile}><CustomIcon iconId="logo-mobile" width="81" height="18" /></NavLink>
            <div className={styles.navWrapper}>
              <nav className={styles.nav}>
                <NavLink to="/" className={`${navLinkClassMain} ${styles.homePageLink}`}>
                  <span className={styles.linkLabel}>Главная</span>
                </NavLink>
                <NavLink to="/genres" className={navLinkClassMain}>
                  <span className={styles.linkLabel}>Жанры</span>
                  <CustomIcon iconId="icon-genres" className={styles.linkIcon} />
                </NavLink>
              </nav>
              <div className={styles.searchWrap} ref={dropdownRef}>
                <CustomInput
                  name="header-search"
                  type="text"
                  placeholder="Поиск"
                  className={styles.search}
                  iconId="icon-search"
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
                {showDropdown && (
                  <SearchDropdown
                    isSearching={isSearching}
                    searchResults={searchResults}
                    onSelectMovie={handleSelectMovie}
                  />
                )}
                <button type="button" className={styles.searchButton}>
                  <CustomIcon iconId="icon-search" className={styles.linkIcon} />
                </button>
              </div>
            </div>
            {status === "loading" && <span className={styles.loader}>Загрузка...</span>}
            {status != "loading" && !user && <a href="#" onClick={handleOpenAuthModal}>
              <span className={styles.linkLabel}>Войти</span>
              <CustomIcon iconId="icon-user" className={styles.linkIcon} />
            </a>}
            {user &&
              <NavLink to="/lk" className={navLinkClassMain}>
                <span className={styles.linkLabel}>{user.name}</span>
                <CustomIcon iconId="icon-user" className={styles.linkIcon} />
              </NavLink>}
          </div>
        </div>
      </header>
      {isAuthModalOpen && <AuthModal onClose={handleCloseAuthModal} />}
    </>
  );
};

export default Header;
/** 고른 테마를 기억하는 localStorage 이름 */
export const THEME_KEY = 'theme';

/**
 * 화면을 그리기 전에 도는 스크립트. 어두운 화면을 고른 사람에게 밝은 화면이 먼저 비치지 않게 한다.
 * <html> 의 dark 클래스가 지금 테마의 원본이고, 바꾸는 일은 src/hooks/use-theme.ts 가 한다.
 */
export const themeScript = `try{if(localStorage.getItem('${THEME_KEY}')==='dark')document.documentElement.classList.add('dark')}catch(e){}`;

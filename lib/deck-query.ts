/**
 * 메인이 "한 화면씩 넘기기"(덱)로 바뀌는 화면 조건.
 * app/styles/deck.css 의 @media 조건과 글자 하나까지 같아야 한다 — tests/site.test.mjs 가 확인한다.
 */
export const DECK_QUERY = "(min-width: 992px) and (min-height: 600px)";

// 작품 정보 화면에서 보여 줄 배우(출연진·작가) 최대 인원.
// 정보만 보여 주는 화면에만 쓴다. 좋아요/싫어요를 고르는 화면(온보딩·관람 기록)과 입력칸에는 쓰지 않는다.
export const MAX_DISPLAY_ACTORS = 10

// 빈 이름을 뺀 뒤 앞에서부터 최대 10명만 남긴다. 10명 이하면 그대로 둔다.
// 배열 또는 쉼표로 이은 문자열을 받는다.
export function limitActors(values) {
  const list = Array.isArray(values)
    ? values
    : typeof values === 'string' ? values.split(',') : []
  return list
    .map((name) => (typeof name === 'string' ? name.trim() : name))
    .filter(Boolean)
    .slice(0, MAX_DISPLAY_ACTORS)
}

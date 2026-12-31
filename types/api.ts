/** Successful responses wrap their payload in `data`. */
export interface ApiData<T> {
  data: T;
}

/** Action endpoints with nothing to return answer with a message. */
export interface ApiMessage {
  message: string;
}

export interface ApiPage<T> {
  data: T[];
  meta: { current_page: number; last_page: number; total: number };
}

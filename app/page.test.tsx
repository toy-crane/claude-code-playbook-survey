import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import Home from "@/app/page";

test("홈 화면은 테마 미리보기 제목과 초대 버튼을 보여준다", () => {
  render(<Home />);

  expect(
    screen.getByRole("heading", { level: 1, name: /shadcn 테마 미리보기/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /초대 보내기/i })
  ).toBeInTheDocument();
});

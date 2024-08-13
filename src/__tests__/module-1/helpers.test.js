import { formatCreationDate, getCourseDuration } from "../../helpers";

describe("helpers", () => {
  test("should returns formatted date (e.g. creationDate: 08/03/2021 => 08.03.2021)", () => {
    const date = "2022/01/01";
    const formattedDate = formatCreationDate(date);
    expect(formattedDate).toBe("2022.01.01");
  });

  test("getCourseDuration function returns formatted duration (e.g. 60 => 01:00 hour, 90 => 01:30 hour, 120 => 02:00 hours)", () => {
    expect(getCourseDuration(60)).toBe("01:00 hour");
    expect(getCourseDuration(90)).toBe("01:30 hour");
    expect(getCourseDuration(120)).toBe("02:00 hours");
  });
});

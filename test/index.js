const tester = require("tester")
    , year = require("..")
    ;

tester.describe("current year", t => {
    t.should("get the current year", () => {
        t.expect(year()).toBe(new Date().getFullYear());
        t.expect(year(true)).toBe(new Date().getFullYear().toString());
    });
    t.should("get the year of a date obj", () => {
        t.expect(year(false, new Date(2014, 0, 1))).toBe(2014);
        t.expect(year(true, new Date(2014, 0, 1))).toBe("2014");
        t.expect(year(new Date(2014, 0, 1))).toBe(2014);
    });
    t.should("return a number by default and a string when requested", () => {
        t.expect(typeof year()).toBe("number");
        t.expect(typeof year(false)).toBe("number");
        t.expect(typeof year(true)).toBe("string");
        t.expect(typeof year(new Date(2020, 5, 15))).toBe("number");
        t.expect(typeof year(true, new Date(2020, 5, 15))).toBe("string");
    });
    t.should("handle year boundaries", () => {
        t.expect(year(new Date(1999, 11, 31, 23, 59, 59, 999))).toBe(1999);
        t.expect(year(new Date(2000, 0, 1, 0, 0, 0, 0))).toBe(2000);
        t.expect(year(true, new Date(1999, 11, 31, 23, 59, 59, 999))).toBe("1999");
        t.expect(year(true, new Date(2000, 0, 1))).toBe("2000");
    });
    t.should("handle leap days", () => {
        t.expect(year(new Date(2024, 1, 29))).toBe(2024);
        t.expect(year(true, new Date(2024, 1, 29))).toBe("2024");
    });
    t.should("handle past and future years", () => {
        t.expect(year(new Date(1970, 0, 1))).toBe(1970);
        t.expect(year(new Date(1066, 9, 14))).toBe(1066);
        t.expect(year(new Date(3000, 6, 1))).toBe(3000);
        t.expect(year(true, new Date(3000, 6, 1))).toBe("3000");
    });
    t.should("handle dates created from timestamps", () => {
        const d = new Date(2010, 3, 10);
        t.expect(year(new Date(d.getTime()))).toBe(2010);
        t.expect(year(false, new Date(d.getTime()))).toBe(2010);
    });
    t.should("fall back to the current year for falsy dates", () => {
        const current = new Date().getFullYear();
        t.expect(year(false, null)).toBe(current);
        t.expect(year(false, undefined)).toBe(current);
        t.expect(year(true, null)).toBe(current.toString());
    });
    t.should("not mutate the given date", () => {
        const d = new Date(2015, 4, 20);
        const time = d.getTime();
        year(d);
        year(true, d);
        t.expect(d.getTime()).toBe(time);
    });
});

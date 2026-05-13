const VEGPONT = "https://fakestoreapi.com/products";
const MASIKVEGPONT = "https://fakestoreapi.com/users"
const OLDAL = "https://fruhuszar.github.io/js_fakestore/";

function betoltTermekek(){
  cy.intercept("GET", VEGPONT).as("getProducts");
    cy.visit(OLDAL);
    cy.get("#termekek").click();
}
describe("passes", () => {
  it("passes", () => {
    cy.visit(OLDAL);
  });
});
describe('termékek lekérése végpontról', () => {
  beforeEach(()=>{
    betoltTermekek();
  })
  it('hálózáti válasz', () => {
    cy.wait("@getProducts").its("response.statusCode").should("eq", 200);
  })
  it('megjeleníti a termékeket', () => {
    cy.wait("@getProducts");
    cy.get(".card").should("have.length.greaterThan", 0);
  })
  it('megjeleníti a felhasználókat', () => {
    cy.intercept("GET", MASIKVEGPONT).as("getUsers");
    cy.visit(OLDAL);
    cy.get("#felhasznalok").click();
    cy.wait("@getUsers");
    cy.get(".user-tartalom").should("have.length.greaterThan", 0);
  })
  describe("hibakezelés", () => {
    it("500-as hibaüzenet", () => {
      cy.intercept("GET", VEGPONT, {
        statusCode: 500,
        body: { error: "Internal Server Error"},
      }).as("getProductsError");
      cy.visit(OLDAL);
      cy.get("#termekek").click();
      cy.wait("@getProductsError");
      cy.get(".error-message").should("be.visible").and("contain", "Hiba történt a termékek lekérése során.");
      })
    })
  })
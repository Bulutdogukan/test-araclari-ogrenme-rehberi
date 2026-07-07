// 🟡 Orta Proje (1/2): saf API testi — cy.request ile CRUD.
// Tarayıcı/UI YOK; doğrudan HTTP. Cypress'in SauceDemo'da kullanamadığın gücü.
describe('API Testleri (cy.request) — jsonplaceholder', () => {
  const base = 'https://jsonplaceholder.typicode.com';

  it('GET /posts/1 → tek kaydı ve doğru id döner (200)', () => {
    cy.request(`${base}/posts/1`).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.have.property('id', 1);
      expect(res.body.title).to.be.a('string');
    });
  });

  it('GET /posts → 100 kayıt döner', () => {
    cy.request(`${base}/posts`).its('body').should('have.length', 100);
  });

  it('POST /posts → yeni kayıt oluşturur (201)', () => {
    cy.request('POST', `${base}/posts`, { title: 'deneme', body: 'icerik', userId: 1 }).then((res) => {
      expect(res.status).to.eq(201);
      expect(res.body).to.include({ title: 'deneme' });
      expect(res.body.id).to.eq(101); // jsonplaceholder sahte id verir
    });
  });

  it('PUT /posts/1 → kaydı günceller (200)', () => {
    cy.request('PUT', `${base}/posts/1`, { id: 1, title: 'guncel', body: 'x', userId: 1 }).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body.title).to.eq('guncel');
    });
  });

  it('DELETE /posts/1 → kaydı siler (200)', () => {
    cy.request('DELETE', `${base}/posts/1`).its('status').should('eq', 200);
  });
});

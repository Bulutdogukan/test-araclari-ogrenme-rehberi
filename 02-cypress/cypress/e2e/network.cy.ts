// 🟡 Orta Proje (2/2): ağ katmanı — cy.intercept ile spy (izleme) + stub (sahteleme).
// demoqa Book Store, kitap listesini bir API'den çeker; o çağrıyı yakalarız.

// demoqa reklamları arada uygulama hatası fırlatır; bunlar testi düşürmesin
Cypress.on('uncaught:exception', () => false);

describe('Ağ Katmanı (cy.intercept) — demoqa Book Store', () => {
  it('spy: kitap listesi API çağrısı yapılır ve 200 döner', () => {
    // Çağrıyı yakala ama dokunma (gerçek yanıt gelsin) → sadece gözetle
    cy.intercept('GET', '**/BookStore/v1/Books').as('getBooks');
    cy.visit('https://demoqa.com/books');

    cy.wait('@getBooks').its('response.statusCode').should('eq', 200);
  });

  it('stub: sahte kitap listesi döndürülünce UI onu gösterir', () => {
    // Gerçek API'yi bypass edip sahte yanıt döndür (backend bozulmadan UI testi)
    cy.intercept('GET', '**/BookStore/v1/Books', {
      statusCode: 200,
      body: {
        books: [
          {
            isbn: '0000000000',
            title: 'SAHTE KITAP',
            subTitle: '',
            author: 'Test Yazar',
            publish_date: '2026-01-01T00:00:00.000Z',
            publisher: 'Test',
            pages: 1,
            description: 'stub',
            website: 'https://example.com',
          },
        ],
      },
    }).as('stubBooks');

    cy.visit('https://demoqa.com/books');
    cy.wait('@stubBooks');
    cy.contains('a', 'SAHTE KITAP').should('exist');
  });
});

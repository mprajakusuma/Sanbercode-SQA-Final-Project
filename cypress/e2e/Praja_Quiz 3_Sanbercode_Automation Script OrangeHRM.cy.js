describe('Verifikasi Fitur Login OrangeHRM', () => {

it('TC-LOG-001 - Login dengan Username dan Password valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]').type('Admin')
    cy.get('[name="password"]').type('admin123')
    cy.get('.orangehrm-login-button').click()
    cy.url().should('include', '/web/index.php/dashboard/index')
  })

it('TC-LOG-002 - Login dengan kedua field (Username & Password) kosong', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]')
    cy.get('[name="password"]')
    cy.get('.orangehrm-login-button').click()
    cy.url().should('include', 'web/index.php/auth/login')
    cy.get('.oxd-input-field-error-message').should('have.length', 2)
    cy.get('.oxd-input-field-error-message').should('contain', 'Required')
    cy.get('.oxd-input-field-error-message').should('be.visible')
  })

it('TC-LOG-003 - Login dengan Username Valid dan Password Invalid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]').type('Admin')
    cy.get('[name="password"]').type('4dmin123')
    cy.get('.orangehrm-login-button').click()
    cy.url().should('include', 'web/index.php/auth/login')
    cy.get('.oxd-alert').should('have.text', 'Invalid credentials')
    cy.get('.oxd-alert').should('be.visible')
  })

it('TC-LOG-004 - Navigasi Halaman "Forgot your password?"', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('.orangehrm-login-forgot').click()
    cy.url().should('include', 'web/index.php/auth/requestPasswordResetCode')
    })

it('TC-LOG-005 - Login dengan Username Valid dan Password kosong', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]').type('Admin')
    cy.get('[name="password"]')
    cy.get('.orangehrm-login-button').click()
    cy.url().should('include', 'web/index.php/auth/login')
    cy.get('.oxd-input-group > .oxd-text').should('have.length', 1)
    cy.get('.oxd-input-group > .oxd-text').should('contain', 'Required')
    cy.get('.oxd-input-group > .oxd-text').should('be.visible')
  })
  
it('TC-LOG-006 - Verifikasi masking karakter pada field Password (karakter tertutup ikon titik/bulat)', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]')
    cy.get('[name="password"]').type('admin123')
    cy.get('[name="password"]').should('have.attr', 'type', 'password')
  })

it('TC-LOG-007 - Login dengan Username tidak terdaftar (Invalid)', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]').type('Admiiin')
    cy.get('[name="password"]').type('admin123')
    cy.get('.orangehrm-login-button').click()
    cy.url().should('include', 'web/index.php/auth/login')
    cy.get('.oxd-alert').should('have.text', 'Invalid credentials')
    cy.get('.oxd-alert').should('be.visible')
  })

it('TC-LOG-008 - Login menggunakan tombol "Enter")', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]').type('Admin')
    cy.get('[name="password"]').type('admin123{Enter}')
    cy.url().should('include', '/web/index.php/dashboard/index')
  })

it('TC-LOG-009 - Login dengan Username kosong dan Password valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]')
    cy.get('[name="password"]').type('admin123')
    cy.get('.orangehrm-login-button').click()
    cy.url().should('include', 'web/index.php/auth/login')
    cy.get('.oxd-input-group > .oxd-text').should('have.length', 1)
    cy.get('.oxd-input-group > .oxd-text').should('contain', 'Required')
    cy.get('.oxd-input-group > .oxd-text').should('be.visible')
  })

it('TC-LOG-010 - Reset Password dengan memasukkan Username dan menampilkan konfirmasi', () => {
  cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/requestPasswordResetCode')
  cy.get('input[name="username"]').type('LebahGanteng')
  cy.get('button[type="submit"]').click()
  cy.contains('link sent successfully').should('be.visible')

})

it('TC-LOG-011 - Login dengan karakter spasi saja pada Username & Passworrd', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]').type(' ')
    cy.get('[name="password"]').type(' ')
    cy.get('.orangehrm-login-button').click()
    cy.url().should('include', 'web/index.php/auth/login')
    cy.get('.oxd-input-group > .oxd-text').should('have.length', 2)
    cy.get('.oxd-input-group > .oxd-text').should('contain', 'Required')
    cy.get('.oxd-input-group > .oxd-text').should('be.visible')
    cy.get('[name="password"]').should('have.attr', 'type', 'password')
  })

it('TC-LOG-012 - Login Berhasil Setelah Sebelumnya Salah Memasukkan Password', () => {
  // Login dengan Username valid dan Password invalid
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]').type('Admin')
    cy.get('[name="password"]').type('4dmin123')
    cy.get('.orangehrm-login-button').click()
    cy.url().should('include', 'web/index.php/auth/login')
    cy.get('.oxd-alert').should('have.text', 'Invalid credentials')
    cy.get('.oxd-alert').should('be.visible')

    //Login dengan Username dan Password valid
    cy.get('[name="username"]').type('Admin')
    cy.get('[name="password"]').type('admin123')
    cy.get('.orangehrm-login-button').click()
    cy.url().should('include', '/web/index.php/dashboard/index')
  })
})
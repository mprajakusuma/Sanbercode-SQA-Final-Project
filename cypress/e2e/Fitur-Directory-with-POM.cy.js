//Import POM Login
import LoginPage from "../support/LoginPage"
import LoginData from "../fixtures/LoginData"

//Import POM Directory
import DirectoryPage from "../support/DirectoryPage"
import DirectoryData from "..//fixtures/DirectoryData.json"

describe('Verifikasi Fitur Directory OrangeHRM dengan POM', () => {

//Login Di Awal Setiap Test Case
beforeEach(() => {
  LoginPage.MasukHalamanLogin()
  LoginPage.MasukanUsername(LoginData.UsernameValid)
  LoginPage.MasukanPassword(LoginData.PasswordValid)
  LoginPage.KlikTombolLogin()
  LoginPage.VerifikasiUrlDashboard()
    })


it('TC-DIR-001 - Mengakses Halaman Directory dari Sidebar Setelah Berhasil Login', () => {
    DirectoryPage.MasukHalamanDirectoryViaSideBar()
  
    // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
    // cy.get(':nth-child(9) > .oxd-main-menu-item').click()
    // cy.url().should('include','viewDirectory')
  })

it('TC-DIR-002 - Pencarian Employee Name diketik langsung lalu klik Search tanpa memilih dari autocomplete', () => {
    DirectoryPage.MasukHalamanDirectoryLangsung()
    DirectoryPage.MasukanEmployeeName(DirectoryData.ValidEmployeeName)
    DirectoryPage.KlikTombolSearchFilter()
    DirectoryPage.VerifikasiUsernameInvalid()
  
    // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/directory/viewDirectory')
    // cy.get('.oxd-autocomplete-text-input > input').type('Russel Hamilton')
    // cy.get('.oxd-button--secondary').click()
    // cy.get('.oxd-input-group > .oxd-text').should('contain', 'Invalid').and('have.length',1).and('be.visible')
  })

it('TC-DIR-003 - Filter karwayan berdasarkan location', () => {
    DirectoryPage.MasukHalamanDirectoryLangsung()
    DirectoryPage.KlikTombolDropdownLokasi()
    DirectoryPage.KlikLokasiTerpilih(DirectoryData.Location)
    DirectoryPage.KlikTombolSearchFilter()
    DirectoryPage.VerifikasiKartuKaryawanDenganLokasiTerpilih(DirectoryData.Location)
  
    // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/directory/viewDirectory')
    // cy.get(':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text-input').click()
    // cy.contains('Texas R&D').click()
    // cy.get('.oxd-button--secondary').click()
    // cy.get('.orangehrm-directory-card-body').should('contain', 'New York Sales Office').and('be.visible')
    })

it('TC-DIR-004 - Melihat detail informasi pada kartu karyawan pada sidebar', () => {
    DirectoryPage.MasukHalamanDirectoryLangsung()
    DirectoryPage.KlikKartuKaryawanYangMunculPalingPertama()
    DirectoryPage.VerifikasiIsiKartuKaryawan()
  
    // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/directory/viewDirectory')
    // cy.get('.oxd-sheet').first().click()
    // cy.get('.orangehrm-corporate-directory-sidebar > .oxd-grid-item').should('be.visible')   
    })

it('TC-DIR-005 - Pencarian nama karyawan yang tidak terdaftar', () => {
    DirectoryPage.MasukHalamanDirectoryLangsung()
    DirectoryPage.MasukanInvalidEmployeeName(DirectoryData.InvalidEmployeeName)
    DirectoryPage.VerifikasiFieldUsernameNoRecordsFound()

  
    // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/directory/viewDirectory')
    // cy.get('.oxd-autocomplete-text-input > input').type('no_name user123')
    // cy.get('.oxd-autocomplete-option').should('contain','No Records Found')       
    })

it('TC-DIR-006 - Menampilkan Suggestion Nama Karyawan pada Field Employee Name hanya dengan mengetik beberapa karakter', () => {
    DirectoryPage.MasukHalamanDirectoryLangsung()
    DirectoryPage.MasukanKarakterUsername(DirectoryData.Char)
    DirectoryPage.VerifikasiSuggestionFieldUsernameBerdasarkanKarakter(DirectoryData.Char)

    // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/directory/viewDirectory')
    // cy.get('.oxd-autocomplete-text-input > input').type('Rus')
    // cy.get('.oxd-autocomplete-option').should('contain','Rus')
    })

it('TC-DIR-007 - Filter karyawan berdasarkan Job Title', () => {
    DirectoryPage.MasukHalamanDirectoryLangsung()
    DirectoryPage.KlikTombolDropDownJobTitle()
    DirectoryPage.KlikJobTitleTerpilih(DirectoryData.JobTitle)
    DirectoryPage.KlikTombolSearchFilter()
    DirectoryPage.VerifikasiKartuKaryawanDenganJobTitleTerpilih(DirectoryData.JobTitle)

    // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/directory/viewDirectory')
    // cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text-input').click()
    // cy.contains('HR Manager').click()
    // cy.get('.oxd-button--secondary').click()
    // cy.get('.orangehrm-directory-card-subtitle').should('contain', 'HR Manager').and('be.visible')       
    })

it('TC-DIR-008 - Reset filter pencarian menggunakan tombol Reset setelah menggunakan fitur filter', () => {
    DirectoryPage.MasukHalamanDirectoryLangsung()
    DirectoryPage.KlikTombolDropDownJobTitle()
    DirectoryPage.KlikJobTitleTerpilih(DirectoryData.JobTitle)
    DirectoryPage.KlikTombolDropdownLokasi()
    DirectoryPage.KlikLokasiTerpilih(DirectoryData.Location)
    DirectoryPage.KlikTombolResetFilter()
    DirectoryPage.VerifikasiResetFieldJobTitle()
    DirectoryPage.VerifikasiResetFieldLocation()
   

  //   cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/directory/viewDirectory')
  //   cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text-input').click()
  //   cy.contains('HR Manager').click()
  //   cy.get(':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text-input').click()
  //   cy.contains('New York Sales Office').click()
  //   cy.get('.oxd-button--ghost').click()
  //   cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text').should('contain','Select') 
  //   cy.get(':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text').should('contain','Select') 
  })
})

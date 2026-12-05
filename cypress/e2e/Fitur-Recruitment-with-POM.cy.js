//Import POM Login
import LoginPage from "../support/LoginPage"
import LoginData from "../fixtures/LoginData"

//Import POM Recruitment
import RecruitmentPage from "../support/RecruitmentPage"
import RecruitmentData from "../fixtures/RecruitmentData.json"

describe('Verifikasi Fitur Recruitment OrangeHRM dengan POM', () => {

//Login Di Awal Setiap Test Case
beforeEach(() => {
  LoginPage.MasukHalamanLogin()
  LoginPage.MasukanUsername(LoginData.UsernameValid)
  LoginPage.MasukanPassword(LoginData.PasswordValid)
  LoginPage.KlikTombolLogin()
  LoginPage.VerifikasiUrlDashboard()
    })


it('TC-REC-001 - Mengakses Halaman Recruitment dari Sidebar Setelah Berhasil Login', () => { 
    RecruitmentPage.MasukHalamanRecruitment()
    
    // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
    // cy.get(':nth-child(5) > .oxd-main-menu-item').click()
    // cy.url().should('include','viewCandidates')
  })

it('TC-REC-002 - Membuka Form Add Candidate', () => { 
    RecruitmentPage.MasukHalamanRecruitment()
    RecruitmentPage.KlikTombolAddCandidate()
    RecruitmentPage.VerifikasiUrlAddCandidate()

    // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates')
    // cy.get('.orangehrm-header-container > .oxd-button').click()
    // cy.url().should('include','addCandidate')
  })

it('TC-REC-003 - Menambahkan kandidat dengan mengosongkan semua field wajib', () => { 
    RecruitmentPage.MasukHalamanRecruitment()
    RecruitmentPage.KlikTombolAddCandidate()
    RecruitmentPage.KlikTombolSaveCandidate()
    RecruitmentPage.VerifikasiFieldFirstNameKosong()
    RecruitmentPage.VerifikasiFieldLastNameKosong()
    RecruitmentPage.VerifikasiFieldEmailKosong()
    
    // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates')
    // cy.get('.orangehrm-header-container > .oxd-button').click()
    // cy.get('.oxd-button--secondary').click()
    // cy.get('.--name-grouped-field > :nth-child(1) > .oxd-text').should('contain', 'Required').and('be.visible')
    // cy.get('.--name-grouped-field > :nth-child(3) > .oxd-text').should('contain', 'Required').and('be.visible')
    // cy.get(':nth-child(1) > .oxd-input-group > .oxd-text').should('contain', 'Required').and('be.visible')
    })

it('TC-REC-004 - Menambahkan kandidat baru hanya dengan mengisi field wajib (Mandatory)', () => { 
    RecruitmentPage.MasukHalamanRecruitment()
    RecruitmentPage.KlikTombolAddCandidate()
    RecruitmentPage.MasukanNamaDepan(RecruitmentData.FirstName)
    RecruitmentPage.MasukanNamaBelakang(RecruitmentData.LastName)
    RecruitmentPage.MasukanEmailKandidat(RecruitmentData.EmailValid)
    RecruitmentPage.KlikTombolSaveCandidate()
    RecruitmentPage.VerifikasiUrlAddCandidate()
    RecruitmentPage.VerifikasiNotifikasiBerhasilMenambahkanKandidat()
    RecruitmentPage.VerifikasiNamaKandidatBaruMunculdiHalaman(RecruitmentData.CandidateName)
   
    
    // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates')
    // cy.get('.orangehrm-header-container > .oxd-button').click()
    // cy.get('[name="firstName"]').type('Cole')
    // cy.get('[name="lastName"]').type('Palmer')
    // cy.get(':nth-child(3) > .oxd-grid-3 > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-input').type('colepalmer@gmail.com')
    // cy.get('.oxd-button--secondary').click()
    // cy.url().should('include','addCandidate')
    // cy.get('.oxd-toast').should('contain','Successfully Saved').and('be.visible')
    // cy.contains('Cole Palmer').should('be.visible')
    })

it('TC-REC-005 - Menambahkan kandidat dengan format email tidak valid', () => { 
    RecruitmentPage.MasukHalamanRecruitment()
    RecruitmentPage.KlikTombolAddCandidate()
    RecruitmentPage.MasukanNamaDepan(RecruitmentData.FirstName)
    RecruitmentPage.MasukanNamaBelakang(RecruitmentData.LastName)
    RecruitmentPage.MasukanEmailKandidat(RecruitmentData.EmailInvalid)
    RecruitmentPage.KlikTombolSaveCandidate()
    RecruitmentPage.VerifikasiUrlAddCandidate()
    RecruitmentPage.VerifikasiFormatEmailInvalid()
    
    // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates')
    // cy.get('.orangehrm-header-container > .oxd-button').click()
    // cy.get('[name="firstName"]').type('Cole')
    // cy.get('[name="lastName"]').type('Palmer')
    // cy.get(':nth-child(3) > .oxd-grid-3 > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-input').type('colepalmer.com')
    // cy.get('.oxd-button--secondary').click()
    // cy.url().should('include','addCandidate')
    // cy.get('.oxd-input-group > .oxd-text').should('contain', "Expected format").and('have.length',1).and('be.visible')
    })

it('TC-REC-006 - Berpindah ke tab Vacancies dan melihat daftar lowongan', () => { 
    RecruitmentPage.MasukHalamanRecruitment()
    RecruitmentPage.KlikTombolVacancies()
    RecruitmentPage.VerifikasiUrlJobVacancy()
    
    // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates')
    // cy.get('.oxd-topbar-body-nav > ul > :nth-child(2)').click()
    // cy.url().should('include','viewJobVacancy')
    })
    
it('TC-REC-007 - Melihat detail kandidat melalui tombol ikon mata (view)', () => { 
    //Testing TC-REC-007 ini cukup situasional dikarenakan sering adanya perubahan pada OrangeHRM, bahkan terkadang bisa saja tidak ada data sama sekali pada list kandidat
    RecruitmentPage.MasukHalamanRecruitment()
    RecruitmentPage.KlikTombolMataDariKandidatPertamaPadaList()
    RecruitmentPage.VerifikasiUrlAddCandidate()

    // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates')
    // cy.get(':nth-child(1) > .oxd-table-row > :nth-child(7) > .oxd-table-cell-actions > :nth-child(1)').first().click()
    // cy.url().should('include', 'addCandidate')
    })
    
it('TC-REC-008 - Reset filter pencarian kandidat setelah sebelumnya telah memilih opsi filter', () => { 
    RecruitmentPage.MasukHalamanRecruitment()
    RecruitmentPage.KlikTombolDropdownStatus()
    RecruitmentPage.KlikOpsiShortlistedpadaStatus()
    RecruitmentPage.KlikTombolResetFilter()
    RecruitmentPage.VerifikasiResetFieldDropdownStatus()
    
    // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates')
    // cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon').click()
    // cy.contains('Shortlisted').click()
    // cy.get('.oxd-button--ghost').click()
    // cy.get(':nth-child(4) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text').should('contain', 'Select')
    // })
    })
})
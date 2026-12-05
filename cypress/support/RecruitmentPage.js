class RecruitmentPage{
    
    //Actions    
    MasukHalamanRecruitment(){
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
        cy.get(':nth-child(5) > .oxd-main-menu-item').click()
        cy.url().should('include','viewCandidates')
    }
    MasukanNamaDepan(NamaDepan){
        cy.get('[name="firstName"]').type(NamaDepan)
    }
    MasukanNamaBelakang(NamaBelakang){
        cy.get('[name="lastName"]').type(NamaBelakang)
    }
    MasukanEmailKandidat(Mail){
        cy.get(':nth-child(3) > .oxd-grid-3 > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-input').type(Mail)
    }
    MasukanEmailInvalidKandidat(InvMail){
        cy.get(':nth-child(3) > .oxd-grid-3 > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-input').type(InvMail)
    }
    KlikTombolAddCandidate(){
        cy.get('.orangehrm-header-container > .oxd-button').click()
    }   
    KlikTombolSaveCandidate(){
        cy.get('.oxd-button--secondary').click()
    }
    KlikTombolVacancies(){
        cy.get('.oxd-topbar-body-nav > ul > :nth-child(2)').click()
    }
    KlikTombolMataDariKandidatPertamaPadaList(){
        cy.get(':nth-child(1) > .oxd-table-row > :nth-child(7) > .oxd-table-cell-actions > :nth-child(1)').first().click()
    }
    KlikTombolDropdownStatus(){
        cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon').click()
    }
    KlikOpsiShortlistedpadaStatus(){
        cy.contains('Shortlisted').click()
    }
    KlikTombolResetFilter(){
        cy.get('.oxd-button--ghost').click()
    }


    //Assertions
    VerifikasiUrlDashboard(){
        cy.url().should('include', '/web/index.php/dashboard/index')
    }
    VerifikasiUrlAddCandidate(){
        cy.url().should('include','addCandidate')
    }
    VerifikasiUrlJobVacancy(){
        cy.url().should('include','viewJobVacancy')
    }
    
    VerifikasiFieldFirstNameKosong(){
        cy.get('.--name-grouped-field > :nth-child(1) > .oxd-text').should('contain', 'Required').and('be.visible')
    }
    VerifikasiFieldLastNameKosong(){
        cy.get('.--name-grouped-field > :nth-child(3) > .oxd-text').should('contain', 'Required').and('be.visible')
    }
    VerifikasiFieldEmailKosong(){
        cy.get(':nth-child(1) > .oxd-input-group > .oxd-text').should('contain', 'Required').and('be.visible')   
    }
    VerifikasiNotifikasiBerhasilMenambahkanKandidat(){
        cy.get('.oxd-toast').should('contain','Successfully Saved').and('be.visible')
    }
    VerifikasiNamaKandidatBaruMunculdiHalaman(NamaKandidat){
        cy.contains(NamaKandidat).should('be.visible')
    }
    VerifikasiFormatEmailInvalid(){
        cy.get('.oxd-input-group > .oxd-text').should('contain', "Expected format").and('have.length',1).and('be.visible')
    }
    VerifikasiResetFieldDropdownStatus(){
        cy.get(':nth-child(4) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text').should('contain', 'Select')
    }
    
}
    
export default new RecruitmentPage ()
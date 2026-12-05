class DirectoryPage{
    
    //Actions    
    MasukHalamanDirectoryViaSideBar(){
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
        cy.get(':nth-child(9) > .oxd-main-menu-item').click()
        cy.url().should('include','viewDirectory')
    }
    MasukHalamanDirectoryLangsung(){
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/directory/viewDirectory')
    }
    MasukanEmployeeName(EmpName){
       cy.get('.oxd-autocomplete-text-input > input').type(EmpName)
    }
    MasukanInvalidEmployeeName(InvEmpName){
        cy.get('.oxd-autocomplete-text-input > input').type(InvEmpName)
    }
    MasukanKarakterUsername(Char){
        cy.get('.oxd-autocomplete-text-input > input').type(Char)
    }
    KlikTombolSearchFilter(){
       cy.get('.oxd-button--secondary').click()
    }
    KlikTombolDropdownLokasi(){
       cy.get(':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text-input').click()
    }
    KlikLokasiTerpilih(Location){
        cy.contains(Location).click()
    }
    KlikTombolDropDownJobTitle(){
        cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text-input').click()
    }
    KlikJobTitleTerpilih(Job){
        cy.contains(Job).click()
    }
    KlikKartuKaryawanYangMunculPalingPertama(){
        cy.get('.oxd-sheet').first().click()
    }
    KlikTombolResetFilter(){
        cy.get('.oxd-button--ghost').click()
    }


    //Assertions
    VerifikasiUrlDirectory(){
        cy.url().should('include', 'viewDirectory')
    }
    VerifikasiUsernameInvalid(){
        cy.get('.oxd-input-group > .oxd-text').should('contain', 'Invalid').and('have.length',1).and('be.visible')
    }
    VerifikasiKartuKaryawanDenganLokasiTerpilih(Location){
        cy.get('.orangehrm-directory-card-body').should('contain', Location).and('be.visible')
    }
    VerifikasiKartuKaryawanDenganJobTitleTerpilih(Job){
        cy.get('.orangehrm-directory-card-subtitle').should('contain', Job).and('be.visible')
    }
    VerifikasiIsiKartuKaryawan(){
        cy.get('.orangehrm-corporate-directory-sidebar > .oxd-grid-item').should('be.visible')
    }
    VerifikasiFieldUsernameNoRecordsFound(){
        cy.get('.oxd-autocomplete-option').should('contain','No Records Found') 
    }
    VerifikasiSuggestionFieldUsernameBerdasarkanKarakter(Karakter){
        cy.get('.oxd-autocomplete-option').should('contain',Karakter)
    }
    VerifikasiResetFieldJobTitle(){
        cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text').should('contain','Select')
    }
    VerifikasiResetFieldLocation(){
        cy.get(':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text').should('contain','Select')
    }
}
export default new DirectoryPage ()
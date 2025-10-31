describe('User API Test', () => {

  it('Create → Get → Update → Get (verify update)', () => {
 const randomString = Math.random()
    .toString(36)
    .replace(/[^a-z]+/g, '') // hanya huruf
    .substring(0, 5);
    
    const user = {
      id: Math.floor(1000 + Math.random() * 9000),
      username: "user_" + randomString,
      firstName: "Risty",
      lastName: "Hasanah",
      email: "cobacoba@gmail.com",
      password: "123angka",
      phone: "087899881111",
      userStatus: 1
    }

    //Create user
    cy.request('POST', 'https://petstore.swagger.io/v2/user', user)
      .then((response) => {
        expect(response.status).to.eq(200)
        cy.log('User created')
      })

    //Get user (after created)
    cy.request('GET', `https://petstore.swagger.io/v2/user/${user.username}`)
      .then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body.username).to.eq(user.username)
        cy.log('User after created')
      })

    //Update user
    const updatedUser = {
      ...user,
      firstName: "Risty Update",
      lastName: "Hasanah Update",
      email: "updateemail@gmail.com",
      phone: "081234567890"
    }

    cy.request('PUT', `https://petstore.swagger.io/v2/user/${user.username}`, updatedUser)
      .then((response) => {
        expect(response.status).to.eq(200)
        cy.log('User updated')
        cy.log('Response from PUT: ' + JSON.stringify(response.body, null, 2))
      })

     //Get user (after updated)
    cy.request('GET', `https://petstore.swagger.io/v2/user/${user.username}`)
      .then((response) => {
        expect(response.status).to.eq(200)
        cy.log(JSON.stringify(response.body, null, 2))
      })
  })
})

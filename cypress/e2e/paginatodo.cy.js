describe('Pruebas de la pagina TODO', () => {
  })

  it('Marcar una tarea como completada', () => {
    cy.visit('https://todomvc.com/examples/react/dist/')
    cy.get('[data-testid="text-input"]').type("comprar el pan{enter}")
    cy.get('[data-testid="todo-item-toggle"]').click()
    cy.get('[data-testid="todo-item"]').should('have.class', 'completed')
  })

  it('Crear tarea', () => {
    cy.visit('https://todomvc.com/examples/react/dist/')
    cy.get('[data-testid="text-input"]').type("comprar cafe{enter}")
    cy.get('[data-testid="todo-item-toggle"]').click()
    cy.get('.toggle').should('exist').click()
  })
  
it('Marcar tarea como completada', () => {
    cy.visit('https://todomvc.com/examples/react/dist/')
    cy.get('[data-testid="text-input"]').type("comprar cafe{enter}")
    cy.get('[data-testid="todo-item-toggle"]').click()
    cy.get('.toggle').should('exist').click()
    cy.get('[data-testid="todo-item-label"]')
    })
it('Desmarcar tarea completada', () => {
    cy.visit('https://todomvc.com/examples/react/dist/')
    cy.get('[data-testid="text-input"]').type("comprar cafe{enter}")
    cy.get('[data-testid="todo-item-toggle"]').click()
    cy.get('.toggle').should('exist').click()
    cy.get('.clear-completed')
    })
it('Editar tarea', () => {
    cy.visit('https://todomvc.com/examples/react/dist/')    
    cy.get('[data-testid="text-input"]').type("comprar cafe{enter}")
    cy.get('[data-testid="todo-item"]').first().as('todo')
    cy.get('@todo').find('[data-testid="todo-item-label"]').dblclick()
    cy.get('[data-testid="text-input"]').last().clear().type('comprar helado')
    })
it('Borrar tarea', () => {
    cy.visit('https://todomvc.com/examples/react/dist/')
    cy.get('[data-testid="text-input"]').type('comprar helado{enter}')
    cy.contains('comprar helado').should('exist')
    cy.contains('comprar helado').parents('li').trigger('mouseover').find('.destroy')
    .click({ force: true })
    cy.contains('comprar helado').should('not.exist')
  })

it('Filtrar tarea', () => {
  cy.visit('https://todomvc.com/examples/react/dist/')
  cy.get('.new-todo').type('tarea 1{enter}')
  cy.get('.new-todo').type('tarea 2{enter}')
  cy.get('.new-todo').type('tarea 3{enter}')
  cy.get('.todo-list li', { timeout: 5000 }).should('have.length', 3)
  cy.get('.todo-list li').eq(0).find('.toggle').click()
  cy.get('.todo-list li').eq(2).find('.toggle').click()
  cy.get('.todo-list li.completed', { timeout: 5000 }).should('have.length', 2)
  cy.contains('Completed').click({ force: true })
  cy.get('.todo-list li', { timeout: 5000 }).should('have.length', 2)
  cy.get('.todo-list li').each($el => cy.wrap($el).should('have.class', 'completed'))
  cy.contains('Active').click({ force: true })
  cy.get('.todo-list li', { timeout: 5000 }).should('have.length', 1)
  cy.get('.todo-list li').each($el => cy.wrap($el).should('not.have.class', 'completed'))
  cy.contains('All').click({ force: true })
 
    })
    
Feature: Login

  Scenario: Successful login
    Given que o usuário está na tela de login
    When preencher usuário e senha válidos
    And clicar no botão login
    Then deve acessar a página de produtos
    Scenario: Invalid login
  Given que o usuário está na tela de login
  When preencher usuário e senha inválidos
  And clicar no botão login
  Then deve exibir mensagem de erro
  Scenario: Locked user
  Given que o usuário está na tela de login
  When preencher usuário bloqueado e senha válida
  And clicar no botão login
  Then deve exibir mensagem de usuário bloqueado
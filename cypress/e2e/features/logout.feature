Feature: Logout

  Scenario: Logout successfully
    Given que o usuário realizou login
    When abrir o menu lateral
    And clicar em logout
    Then deve voltar para a tela de login
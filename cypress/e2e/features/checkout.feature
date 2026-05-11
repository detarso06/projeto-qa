Feature: Checkout

  Scenario: Complete purchase successfully
    Given que o usuário realizou login
    When adicionar um produto ao carrinho
    And acessar o carrinho
    And iniciar checkout
    And preencher os dados da compra
    And finalizar compra
    Then a compra deve ser concluída com sucesso
    Scenario: Checkout with empty fields
  Given que o usuário realizou login
  When adicionar um produto ao carrinho
  And acessar o carrinho
  And iniciar checkout
  And continuar checkout sem preencher dados
  Then deve exibir mensagem de erro no checkout
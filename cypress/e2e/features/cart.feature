Feature: Cart

  Scenario: Add product to cart
    Given que o usuário realizou login
    When adicionar um produto ao carrinho
    And acessar o carrinho
    Then o produto deve estar no carrinho
    Scenario: Remove product from cart
  Given que o usuário realizou login
  When adicionar um produto ao carrinho
  And acessar o carrinho
  And remover o produto do carrinho
  Then o carrinho deve ficar vazio
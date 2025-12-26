// É um padrão de projeto de criação ( lida com a criação de objetos)
// oculta a lógca de instanciação do código cliente, o método fábrica será responsável por instanciar as classes desejadas
// É obtido atrave´s de herança, O Método fábrica pode ser criado ou sobrescrito por subclasses
// Dá fleibilidade ao código cliente permitindo a criação de novas factories sem a necessidade de alterar o código já escrito (OCP)


// PRODUCT: Interface em comum para produtos FinalizationRegistry, Classes que implementam o factory method devem retornar produtos que implementam essa interface.
// REsponsável pela criação de um factory method abstrato ( também pode implementar um factory method). Essa classe pode e deve conter outros membros (méotodo e atributos) para su alógica interna
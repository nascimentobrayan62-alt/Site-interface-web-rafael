// Execute com: dart run dart/examples.dart
String parOuImpar(int n) {
  if (n % 2 == 0) {
    return 'par';
  }
  return 'ímpar';
}

void main() {
  int numero = 7;          // variável e tipo
  String nome = 'Ana';
  print('$nome: $numero é ${parOuImpar(numero)}');
  for (var i = 1; i <= 3; i++) { // repetição
    print('$i é ${parOuImpar(i)}');
  }
}

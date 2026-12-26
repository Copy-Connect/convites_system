-- Os pontos antigos podiam cair fora da rua, e o Street View abria uma tela preta. Cada um é procurado de novo na próxima visita.
UPDATE `Order` SET `latitude` = NULL, `longitude` = NULL, `locatedAt` = NULL;

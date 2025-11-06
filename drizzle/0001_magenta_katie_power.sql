CREATE TABLE `cardapio_pratos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`cardapioId` int NOT NULL,
	`fichaId` int NOT NULL,
	`disponivel` boolean NOT NULL DEFAULT true,
	`ordem` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `cardapio_pratos_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `cardapios` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nome` varchar(255) NOT NULL,
	`data` timestamp NOT NULL,
	`descricao` text,
	`ativo` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cardapios_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `ficha_ingredientes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`fichaId` int NOT NULL,
	`ingredienteId` int NOT NULL,
	`quantidadeGramas` decimal(10,2) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `ficha_ingredientes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `fichas_tecnicas` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nomePrato` varchar(255) NOT NULL,
	`categoria` varchar(100) NOT NULL,
	`descricao` text,
	`porcoes` int NOT NULL,
	`tempoPrep` int,
	`modoPrep` text,
	`precoVenda` decimal(10,2) NOT NULL,
	`custoTotal` decimal(10,2),
	`margem` decimal(5,2),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `fichas_tecnicas_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `ingredientes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nome` varchar(255) NOT NULL,
	`unidadeMedida` varchar(50) NOT NULL,
	`custoUnitario` decimal(10,2) NOT NULL,
	`estoqueAtual` decimal(10,2) NOT NULL,
	`estoqueMinimo` decimal(10,2) NOT NULL,
	`fornecedor` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `ingredientes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `inventario_itens` (
	`id` int AUTO_INCREMENT NOT NULL,
	`inventarioId` int NOT NULL,
	`ingredienteId` int NOT NULL,
	`quantidadeTeor` decimal(10,2) NOT NULL,
	`quantidadeFisica` decimal(10,2),
	`diferenca` decimal(10,2),
	`observacoes` text,
	`ajustado` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `inventario_itens_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `inventarios` (
	`id` int AUTO_INCREMENT NOT NULL,
	`dataInventario` timestamp NOT NULL,
	`status` enum('aberto','fechado') NOT NULL DEFAULT 'aberto',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `inventarios_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `mesas` (
	`id` int AUTO_INCREMENT NOT NULL,
	`numero` int NOT NULL,
	`cardapioId` int,
	`ativo` boolean NOT NULL DEFAULT true,
	`qrcode` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `mesas_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `movimentacoes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`ingredienteId` int NOT NULL,
	`tipo` enum('entrada','saida') NOT NULL,
	`quantidade` decimal(10,2) NOT NULL,
	`observacao` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `movimentacoes_id` PRIMARY KEY(`id`)
);

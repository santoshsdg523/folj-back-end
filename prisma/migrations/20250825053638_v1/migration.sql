-- CreateTable
CREATE TABLE `user` (
    `Id` VARCHAR(20) NOT NULL,
    `PhoneNumber` VARCHAR(12) NOT NULL,
    `Password` VARCHAR(50) NULL,
    `EMail` VARCHAR(50) NULL,
    `createdAt` DATETIME(0) NULL DEFAULT CURRENT_TIMESTAMP(0),
    `updatedAt` DATETIME(0) NULL DEFAULT CURRENT_TIMESTAMP(0),

    PRIMARY KEY (`Id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `UserDetails` (
    `Id` VARCHAR(20) NOT NULL,
    `PhoneNumber` VARCHAR(12) NOT NULL,
    `EMail` VARCHAR(50) NULL,
    `FirstName` VARCHAR(20) NULL,
    `LastName` VARCHAR(20) NULL,
    `State` VARCHAR(20) NULL,
    `City` VARCHAR(20) NULL,
    `PinCode` VARCHAR(20) NULL,
    `Address` VARCHAR(200) NULL,
    `Role` VARCHAR(20) NULL,
    `createdAt` DATETIME(0) NULL DEFAULT CURRENT_TIMESTAMP(0),
    `updatedAt` DATETIME(0) NULL DEFAULT CURRENT_TIMESTAMP(0),

    PRIMARY KEY (`Id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

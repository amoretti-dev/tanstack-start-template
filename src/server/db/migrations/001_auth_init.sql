BEGIN TRY

BEGIN TRAN;

-- CreateTable
CREATE TABLE [dbo].[Users] (
    [id] NVARCHAR(1000) NOT NULL,
    [email] NVARCHAR(1000) NOT NULL,
    [name] NVARCHAR(1000),
    [isActive] BIT NOT NULL CONSTRAINT [Users_isActive_df] DEFAULT 1,
    [passwordHash] NVARCHAR(1000),
    [provider] VARCHAR(20) NOT NULL CONSTRAINT [Users_provider_df] DEFAULT 'LOCAL',
    [providerId] VARCHAR(255),
    [accessLevel] VARCHAR(20) NOT NULL CONSTRAINT [Users_accessLevel_df] DEFAULT 'SELECTIVE',
    [createdAt] DATETIME2 NOT NULL CONSTRAINT [Users_createdAt_df] DEFAULT CURRENT_TIMESTAMP,
    [updatedAt] DATETIME2 NOT NULL,
    CONSTRAINT [Users_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [Users_email_key] UNIQUE NONCLUSTERED ([email]),
    CONSTRAINT [Users_provider_providerId_key] UNIQUE NONCLUSTERED ([provider],[providerId])
);

-- CreateTable
CREATE TABLE [dbo].[Reports] (
    [id] NVARCHAR(1000) NOT NULL,
    [key] NVARCHAR(1000) NOT NULL,
    [name] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [Reports_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [Reports_key_key] UNIQUE NONCLUSTERED ([key])
);

-- CreateTable
CREATE TABLE [dbo].[ReportPermissions] (
    [id] NVARCHAR(1000) NOT NULL,
    [userId] NVARCHAR(1000) NOT NULL,
    [reportId] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [ReportPermissions_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [ReportPermissions_userId_reportId_key] UNIQUE NONCLUSTERED ([userId],[reportId])
);

-- CreateTable
CREATE TABLE [dbo].[Sessions] (
    [id] NVARCHAR(1000) NOT NULL,
    [userId] NVARCHAR(1000) NOT NULL,
    [expiresAt] DATETIME2 NOT NULL,
    [createdAt] DATETIME2 NOT NULL CONSTRAINT [Sessions_createdAt_df] DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT [Sessions_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateTable
CREATE TABLE [dbo].[PasswordResetTokens] (
    [id] NVARCHAR(1000) NOT NULL,
    [userId] NVARCHAR(1000) NOT NULL,
    [token] NVARCHAR(1000) NOT NULL,
    [expiresAt] DATETIME2 NOT NULL,
    [createdAt] DATETIME2 NOT NULL CONSTRAINT [PasswordResetTokens_createdAt_df] DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT [PasswordResetTokens_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [PasswordResetTokens_token_key] UNIQUE NONCLUSTERED ([token])
);

-- CreateIndex
CREATE NONCLUSTERED INDEX [Users_email_idx] ON [dbo].[Users]([email]);

-- AddForeignKey
ALTER TABLE [dbo].[ReportPermissions] ADD CONSTRAINT [ReportPermissions_userId_fkey] FOREIGN KEY ([userId]) REFERENCES [dbo].[Users]([id]) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[ReportPermissions] ADD CONSTRAINT [ReportPermissions_reportId_fkey] FOREIGN KEY ([reportId]) REFERENCES [dbo].[Reports]([id]) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[Sessions] ADD CONSTRAINT [Sessions_userId_fkey] FOREIGN KEY ([userId]) REFERENCES [dbo].[Users]([id]) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[PasswordResetTokens] ADD CONSTRAINT [PasswordResetTokens_userId_fkey] FOREIGN KEY ([userId]) REFERENCES [dbo].[Users]([id]) ON DELETE CASCADE ON UPDATE CASCADE;

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH

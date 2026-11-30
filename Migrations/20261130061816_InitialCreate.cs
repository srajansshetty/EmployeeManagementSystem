
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace EmployeeManagementAPI.Migrations
{
    public partial class InitialCreate : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // Employees table already exists in SQL Server.
            // No table creation required.
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            // Preserve the existing Employees table.
            // Do not drop existing employee records.
        }
    }
}

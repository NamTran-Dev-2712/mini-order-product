using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace _.Migrations
{
    /// <inheritdoc />
    public partial class update_index : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_categories_name_slug",
                table: "categories");

            migrationBuilder.CreateIndex(
                name: "IX_categories_name_slug",
                table: "categories",
                columns: new[] { "name", "slug" },
                unique: true,
                filter: "\"is_deleted\" = false");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_categories_name_slug",
                table: "categories");

            migrationBuilder.CreateIndex(
                name: "IX_categories_name_slug",
                table: "categories",
                columns: new[] { "name", "slug" },
                unique: true);
        }
    }
}

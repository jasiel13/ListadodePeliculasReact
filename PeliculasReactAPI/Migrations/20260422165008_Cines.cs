using Microsoft.EntityFrameworkCore.Migrations;
using NetTopologySuite.Geometries;

#nullable disable

namespace PeliculasReactAPI.Migrations
{
    /// <inheritdoc />
    public partial class Cines : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_PeliculasCines_Cine_CineId",
                table: "PeliculasCines");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Cine",
                table: "Cine");

            migrationBuilder.RenameTable(
                name: "Cine",
                newName: "Cines");

            migrationBuilder.AddColumn<Point>(
                name: "Ubicacion",
                table: "Cines",
                type: "geography",
                nullable: false);

            migrationBuilder.AddPrimaryKey(
                name: "PK_Cines",
                table: "Cines",
                column: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_PeliculasCines_Cines_CineId",
                table: "PeliculasCines",
                column: "CineId",
                principalTable: "Cines",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_PeliculasCines_Cines_CineId",
                table: "PeliculasCines");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Cines",
                table: "Cines");

            migrationBuilder.DropColumn(
                name: "Ubicacion",
                table: "Cines");

            migrationBuilder.RenameTable(
                name: "Cines",
                newName: "Cine");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Cine",
                table: "Cine",
                column: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_PeliculasCines_Cine_CineId",
                table: "PeliculasCines",
                column: "CineId",
                principalTable: "Cine",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}

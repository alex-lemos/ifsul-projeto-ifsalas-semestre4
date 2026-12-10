<?php

namespace Database\Seeders;

use App\Models\Departamento;
use Illuminate\Database\Seeder;

class DepartamentoSeeder extends Seeder
{
    public function run(): void
    {
        $nomes = [
            'CINAT Bio', 'CINAT Fis', 'CINAT Mat', 'CINAT Qui',
            'COOHTEC Fil', 'COOHTEC Geo', 'COOHTEC Gest', 'COOHTEC Hist', 'COOHTEC Soc',
            'COLINC Art', 'COLINC Ing', 'COLINC Port',
            'Ed Fis', 'DEG', 'DINT', 'EDI', 'EME', 'QUI', 'TEC', 'TRO',
            'MEC', 'TELE', 'DES', 'EE', 'EQ', 'FPG', 'LC', 'TGA',
            'TSA', 'TSI', 'PPGEdu',
        ];

        foreach ($nomes as $nome) {
            Departamento::firstOrCreate(
                ['nome' => $nome],
                ['email' => null, 'telefone' => null],
            );
        }
    }
}

/*
 * This file is part of LiquidBounce (https://github.com/CCBlueX/LiquidBounce)
 *
 * Copyright (c) 2015 - 2026 CCBlueX
 *
 * LiquidBounce is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * LiquidBounce is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with LiquidBounce. If not, see <https://www.gnu.org/licenses/>.
 */

package net.ccbluex.liquidbounce.integration.interop.protocol.rest.v1.game

import net.minecraft.client.player.LocalPlayer

/**
 * Player data stub for REST API
 * REST API integration is disabled in this build
 */
data class PlayerData(
    val health: Float = 0f,
    val maxHealth: Float = 0f,
    val food: Int = 0,
    val saturation: Float = 0f,
    val armor: Int = 0,
    val level: Int = 0,
    val xp: Float = 0f
) {
    companion object {
        @JvmStatic
        fun fromPlayer(player: LocalPlayer): PlayerData {
            return PlayerData(
                health = player.health,
                maxHealth = player.maxHealth,
                food = player.foodData.foodLevel,
                saturation = player.foodData.saturationLevel,
                armor = player.armorValue,
                level = player.experienceLevel,
                xp = player.experienceProgress
            )
        }
    }
}

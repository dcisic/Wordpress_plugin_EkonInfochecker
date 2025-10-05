<?php
/*
Plugin Name: Ai_detect
Description: A plugin to detect the type of news article using AI models.
Version: 1.0
Author: Dragan Cisic (2024)
*/

// Exit if accessed directly
if (!defined('ABSPATH')) {
    exit;
}

// Enqueue the necessary scripts and styles
function ai_detect_enqueue_scripts() {
    wp_enqueue_script('jquery');
    wp_enqueue_script('ai_detect_script', plugin_dir_url(__FILE__) . 'ai_detect.js', array('jquery'), null, true);
    wp_enqueue_style('ai_detect_style', plugin_dir_url(__FILE__) . 'ai_detect.css');
}
add_action('wp_enqueue_scripts', 'ai_detect_enqueue_scripts');

// Shortcode to display the form
function ai_detect_form_shortcode() {
    ob_start();
    ?>
    <form id="botun">
        <div class="row">
            <p>
                Link do članka: <input id="Quest" name="quest" size="80">
                <button id='Search' type="button" onclick="fetchData()">Raspoznaj tip vijesti</button>
                <button id='Refresh' type="button" hidden="hidden" onclick="refresh()">Osvježi</button>
            </p>
        </div>
        <div class="row">
            <p>
                Izaberite model:
                <select id="modelDropdown" class="form-select">
                    <option value="distilbert" selected>Distilbert</option>
                    <option value="bert">bert</option>
                    <option value="bertic">bertić</option>
                </select>
            </p>
        </div>
    </form>
    <center><b><p id="show" style="color: #FF0000;"></p></b></center>
    <br>
    <center><button onclick="openModelLink()">Opis modela</button></center>
    <br>

    <H3>Rezultat</H3>
    <br>
    <div class="table-container">
        <table id="data-table" border="1">
            <thead>
                
                    <th>Kategorija</th>
                    <th>Postotak</th>
                
            </thead>
            <tbody>
            </tbody>
        </table>
		<br>
	
    </div>
    <?php
    return ob_get_clean();
}
add_shortcode('ai_detect_form', 'ai_detect_form_shortcode');
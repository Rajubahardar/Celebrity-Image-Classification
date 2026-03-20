Dropzone.autoDiscover = false;

function init() {
    let dz = new Dropzone("#dropzone", {
        url: "#",  // Dummy URL since we're handling upload manually via AJAX
        maxFiles: 1,
        addRemoveLinks: true,
        dictDefaultMessage: "Drop files here or click to upload",
        autoProcessQueue: false,
        acceptedFiles: "image/*",  // Only accept image files
        init: function() {
            this.on("addedfile", function(file) {
                // Remove previous file if exists
                if (this.files.length > 1) {
                    this.removeFile(this.files[0]);
                }
            });

            this.on("thumbnail", function(file) {
                // File preview is ready, now we can process it
                file.previewElement.classList.add("dz-success");
            });
        }
    });
    
    $("#submitBtn").on('click', function (e) {
        e.preventDefault();
        
        // Check if file is added
        if (dz.files.length === 0) {
            alert("Please upload an image first!");
            return;
        }
        
        let file = dz.files[0];
        
        // Read file as base64
        let reader = new FileReader();
        reader.onload = function(event) {
            let imageData = event.target.result;
            
            // Show loading state
            $("#submitBtn").prop('disabled', true).text('Processing...');
            $("#error").hide();
            $("#resultHolder").hide();
            $("#divClassTable").hide();
            
            var url = "http://127.0.0.1:5000/classify_image";

            $.post(url, {
                image_data: imageData
            }, function(data, status) {
                /* 
                Below is a sample response if you have two faces in an image lets say virat and roger together.
                Most of the time if there is one person in the image you will get only one element in below array
                data = [
                    {
                        class: "virat_kohli",
                        class_probability: [1.05, 12.67, 22.00, 4.5, 91.56],
                        class_dictionary: {
                            lionel_messi: 0,
                            maria_sharapova: 1,
                            roger_federer: 2,
                            serena_williams: 3,
                            virat_kohli: 4
                        }
                    },
                    {
                        class: "roger_federer",
                        class_probability: [7.02, 23.7, 52.00, 6.1, 1.62],
                        class_dictionary: {
                            lionel_messi: 0,
                            maria_sharapova: 1,
                            roger_federer: 2,
                            serena_williams: 3,
                            virat_kohli: 4
                        }
                    }
                ]
                */
                console.log(data);
                
                // Reset button state
                $("#submitBtn").prop('disabled', false).text('Classify');
                
                if (!data || data.length == 0) {
                    $("#resultHolder").hide();
                    $("#divClassTable").hide();                
                    $("#error").show();
                    return;
                }
                
                let players = ["lionel_messi", "maria_sharapova", "roger_federer", "serena_williams", "virat_kohli"];
                
                let match = null;
                let bestScore = -1;
                
                for (let i = 0; i < data.length; ++i) {
                    let maxScoreForThisClass = Math.max(...data[i].class_probability);
                    if (maxScoreForThisClass > bestScore) {
                        match = data[i];
                        bestScore = maxScoreForThisClass;
                    }
                }
                
                if (match) {
                    $("#error").hide();
                    $("#resultHolder").show();
                    $("#divClassTable").show();
                    
                    // Display the matched player's card
                    $("#resultHolder").html($(`[data-player="${match.class}"]`).html());
                    
                    let classDictionary = match.class_dictionary;
                    for (let personName in classDictionary) {
                        let index = classDictionary[personName];
                        let probabilityScore = match.class_probability[index];
                        let elementName = "#score_" + personName;
                        $(elementName).html(probabilityScore.toFixed(2));
                    }
                }
            }).fail(function(xhr, status, error) {
                // Handle error
                console.error("Error:", error);
                $("#submitBtn").prop('disabled', false).text('Classify');
                $("#error").show();
                $("#resultHolder").hide();
                $("#divClassTable").hide();
            });
        };
        
        reader.onerror = function(error) {
            console.error("Error reading file:", error);
            alert("Error reading file. Please try again.");
            $("#submitBtn").prop('disabled', false).text('Classify');
        };
        
        reader.readAsDataURL(file);
    });
}

$(document).ready(function() {
    console.log("ready!");
    $("#error").hide();
    $("#resultHolder").hide();
    $("#divClassTable").hide();

    init();
});